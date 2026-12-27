import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from "react";
import { text, textOf } from "../../content";
import type { AreaDefinition, Point, ReactionAnimation, WorldObject } from "../../contracts";
import { Art, BigButton, Caption } from "../../ui";
import { distance } from "../domain/geometry";
import { pickHint } from "../domain/hints";
import type { Move } from "../domain/movement";
import { step, type WorldEffect, type WorldIntent, type WorldState } from "../domain/world";
import styles from "./Scene.module.css";

const NUDGE_MS = 10_000;
const HINT_MS = 20_000;
const FIRST_HINT_MS = 6_000;
const MAX_INVITING = 3;

export interface SceneProps {
  area: AreaDefinition;
  world: WorldState;
  flags: readonly string[];
  visitedAreaIds: readonly string[];
  discoveredObjectIds: readonly string[];
  reducedMotion: boolean;
  /** Lần chơi đầu tiên: có bàn tay minh họa và gợi ý sớm hơn. */
  firstTime: boolean;
  onWorld: (state: WorldState) => void;
  onEffect: (effect: WorldEffect) => void;
  /** Phụ đề của câu đang đọc; bong bóng thoại đã có câu đó thì không hiện lại. */
  caption: string;
  /** Đọc một câu gợi ý. */
  onSpeak: (lineId: string) => void;
}

// Tọa độ thế giới -> tỉ lệ khung cảnh. Cảnh co giãn thì mọi thứ co theo, không cần tính lại.
const percent = ({ x, y }: Point): CSSProperties => ({ left: `${x / 16}%`, top: `${y / 9}%` });
const box = (position: Point, { w, h }: { w: number; h: number }): CSSProperties => ({
  ...percent(position), width: `${w / 16}%`, height: `${h / 9}%`,
});
const translate = ({ x, y }: Point) => `translate(${x / 16}cqw, ${y / 9}cqh)`;

export function Scene(props: SceneProps) {
  const { area, world, flags, firstTime, onSpeak } = props;
  const scene = useRef<HTMLDivElement>(null);
  const [ripple, setRipple] = useState<{ at: Point; id: number } | null>(null);
  const [reaction, setReaction] = useState<{ objectId: string; animation: ReactionAnimation; id: number } | null>(null);
  const [bubble, setBubble] = useState<{ speaker: WorldObject; lineId: string; activityObjectId?: string } | null>(null);
  const [nudged, setNudged] = useState<string | null>(null);
  const [hinted, setHinted] = useState(false);
  const [showHand, setShowHand] = useState(firstTime);

  function screenToWorld(event: { clientX: number; clientY: number }): Point {
    const rect = scene.current!.getBoundingClientRect();
    return { x: ((event.clientX - rect.left) / rect.width) * 1600, y: ((event.clientY - rect.top) / rect.height) * 900 };
  }

  function send(intent: WorldIntent) {
    const { state, effects } = step(world, intent, { area, flags, now: performance.now() });
    if (intent.type !== "arrived") {
      setBubble(null);
      setNudged(null);
      setShowHand(false);
    }
    props.onWorld(state);
    for (const effect of effects) {
      if (effect.type === "objectReacted") {
        setReaction({ objectId: effect.objectId, animation: effect.reaction.animation, id: performance.now() });
      }
      if (effect.type === "npcSpoke") {
        const speaker = area.objects.find(({ id }) => id === effect.objectId)!;
        setBubble({ speaker, lineId: effect.lineId, activityObjectId: effect.activityObjectId });
      }
      props.onEffect(effect);
    }
  }

  // Bé chưa chạm gì một lúc: vật gần đó nhún, rồi một câu gợi ý duy nhất trong mỗi lần ghé khu.
  const nudge = useEffectEvent(() => {
    const near = area.objects
      .filter(({ kind }) => kind === "prop" || kind === "activity")
      .sort((a, b) => distance(a.standAt, world.position) - distance(b.standAt, world.position))[0];
    setNudged(near?.id ?? null);
  });
  const giveHint = useEffectEvent(() => {
    const hint = pickHint(area, flags, props.visitedAreaIds);
    setHinted(true);
    if (!hint) return;
    setNudged(hint.targetObjectId);
    const speaker = area.objects.find(({ kind }) => kind === "npc");
    if (speaker) setBubble({ speaker, lineId: hint.lineId });
    onSpeak(hint.lineId);
  });
  useEffect(() => {
    if (world.move) return;
    const timers = [setTimeout(() => nudge(), NUDGE_MS)];
    if (!hinted) timers.push(setTimeout(() => giveHint(), firstTime && !showHand ? FIRST_HINT_MS : HINT_MS));
    return () => timers.forEach(clearTimeout);
  }, [world, hinted, firstTime, showHand]);

  const inviting = area.objects
    .filter((o) => o.kind === "activity" || (o.kind === "prop" && !props.discoveredObjectIds.includes(o.id)))
    .slice(0, MAX_INVITING)
    .map(({ id }) => id);

  const onPointerDown = (event: PointerEvent) => {
    if (event.isPrimary) setRipple({ at: screenToWorld(event), id: event.timeStamp });
  };

  return (
    <>
    <div ref={scene} className={styles.scene} onPointerDown={onPointerDown}>
      <Art id={area.backgroundAssetId} className={styles.background} />
      <div className={styles.ground} data-testid="ground" onClick={(event) => send({ type: "tapGround", at: screenToWorld(event) })} />

      {area.marks.filter(({ flag }) => flags.includes(flag)).map((mark) => (
        <span key={mark.flag} className={styles.mark} data-mark={mark.flag} style={box(mark.position, mark.size)}>
          <Art id={mark.assetId} />
        </span>
      ))}

      {area.objects.map((object) => {
        const reacting = reaction?.objectId === object.id ? reaction : null;
        return (
          <button
            key={object.id}
            type="button"
            className={styles.object}
            style={box(object.position, object.hitSize)}
            aria-label={textOf(object.labelId)}
            data-inviting={inviting.includes(object.id) || undefined}
            data-nudged={nudged === object.id || undefined}
            onClick={() => send({ type: "tapObject", objectId: object.id })}
          >
            <span key={reacting?.id} className={styles.art} data-anim={reacting?.animation}>
              <Art id={object.assetId} />
            </span>
          </button>
        );
      })}

      <Actor world={world} reducedMotion={props.reducedMotion} onArrived={(moveId) => send({ type: "arrived", moveId })} />

      {ripple && <span key={ripple.id} className={styles.ripple} style={percent(ripple.at)} />}
      {showHand && <span className={styles.hand} style={percent({ x: 980, y: 760 })}><Art id="hand" /></span>}

      {bubble && (
        <div className={styles.bubble} style={bubblePlace(bubble.speaker)}>
          <p>{textOf(bubble.lineId)}</p>
          {bubble.activityObjectId && (
            <BigButton icon="play" onClick={() => send({ type: "tapObject", objectId: bubble.activityObjectId! })}>
              {text["world.invite"]}
            </BigButton>
          )}
        </div>
      )}
    </div>
    {props.caption && props.caption !== textOf(bubble?.lineId ?? "") && <Caption>{props.caption}</Caption>}
    </>
  );
}

function bubblePlace({ position, hitSize }: WorldObject): CSSProperties {
  const x = Math.min(1180, Math.max(420, position.x));
  return { left: `${x / 16}%`, bottom: `${(900 - (position.y - hitSize.h / 2)) / 9}%` };
}

interface ActorProps {
  world: WorldState;
  reducedMotion: boolean;
  onArrived: (moveId: number) => void;
}

function Actor({ world: { move, position }, reducedMotion, onArrived }: ActorProps) {
  const element = useRef<HTMLDivElement>(null);
  useMoveAnimation(element, move, reducedMotion, onArrived);
  return (
    <div ref={element} className={styles.actor} data-testid="actor" style={{ transform: translate(move?.to ?? position) }}>
      <span className={styles.actorBody} data-walking={(move && !reducedMotion) || undefined}>
        <Art id="rabbit" />
      </span>
    </div>
  );
}

/** Một animation của trình duyệt cho mỗi lượt đi. React chỉ render lúc bắt đầu và lúc tới nơi. */
function useMoveAnimation(element: RefObject<HTMLDivElement | null>, move: Move | null, reduced: boolean, onArrived: (id: number) => void) {
  const arrived = useEffectEvent(onArrived);
  useLayoutEffect(() => {
    if (!move) return;
    const from = translate(move.from);
    const to = translate(move.to);
    const frames = reduced
      ? [{ transform: from, opacity: 1 }, { transform: from, opacity: 0, offset: 0.5 }, { transform: to, opacity: 0, offset: 0.5 }, { transform: to, opacity: 1 }]
      : [{ transform: from }, { transform: to }];
    const animation = element.current!.animate(frames, { duration: reduced ? 300 : move.durationMs, easing: "linear" });
    animation.onfinish = () => arrived(move.id);
    return () => animation.cancel();
  }, [element, move, reduced]);
}
