import { useState, type CSSProperties, type MouseEvent } from "react";
import { artColors, artStamps, artTools, text, textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art, BigButton } from "../../../ui";
import { gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { drawings } from "./pictures";
import { addStamp, closingLines, HEIGHT, picturesFor, STAMP_SIZE, WIDTH, type Stamp } from "./rules";
import styles from "./ArtCorner.module.css";

type Brush = { kind: "color" | "stamp"; id: string };
const CARD = { "--size": "42cqmin" } as CSSProperties;
const hexOf = (id: string | undefined) => artColors.find((color) => color.id === id)?.hex ?? "#ffffff";

/** Không có đúng hay sai: bé chọn tranh, tô và dán tùy ý, tự quyết định khi nào xong. */
export default function ArtCorner(props: MiniGameProps) {
  const { level, audio } = props;
  const tools = artTools[level];
  const [pictures] = useState(() => picturesFor(level));
  const [picture, setPicture] = useState<string | null>(null);
  const [brush, setBrush] = useState<Brush>({ kind: "color", id: artColors[0]!.id });
  const [fills, setFills] = useState<Record<string, string>>({});
  const [stamps, setStamps] = useState<Stamp[]>([]);
  // Nghĩ lâu rồi mới tô không phải là cần trợ giúp.
  const game = useRounds({ ...props, onRoundComplete: () => props.onRoundComplete({ support: "none" }) }, [[picture ? "art.paint" : "art.choose"]]);

  if (!picture) {
    return (
      <div className={shared.board}>
        <div className={shared.row} style={CARD}>
          {pictures.map(({ id }, i) => (
            <button key={id} type="button" className={shared.item} data-picture={id} aria-label={textOf(`art.picture.${id}`)}
              onClick={() => { game.act(); setPicture(id); audio.playSfx("paper"); void audio.speak(`art.picture.${id}`, "art.paint"); }}>
              <Drawing id={id} />
              <HelpHand show={game.showHand && i === 0} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const pick = (next: Brush, lineId: string) => {
    game.act();
    setBrush(next);
    audio.playSfx("tap");
    void audio.speak(lineId);
  };
  const paint = (region: string) => {
    if (brush.kind !== "color") return;
    game.act();
    audio.playSfx("pop");
    setFills((all) => ({ ...all, [region]: brush.id }));
  };
  const stick = (event: MouseEvent<SVGSVGElement>) => {
    if (brush.kind !== "stamp") return;
    game.act();
    const box = event.currentTarget.getBoundingClientRect();
    audio.playSfx("pop");
    setStamps((all) => addStamp(all, brush.id, ((event.clientX - box.left) / box.width) * WIDTH, ((event.clientY - box.top) / box.height) * HEIGHT));
  };
  const peel = (event: MouseEvent, key: number) => {
    event.stopPropagation();
    game.act();
    audio.playSfx("paper");
    setStamps((all) => all.filter((stamp) => stamp.key !== key));
  };
  const started = Object.keys(fills).length > 0 || stamps.length > 0;
  const tool = (kind: Brush["kind"], id: string, lineId: string) => (
    <button key={id} type="button" className={`${shared.item} ${styles.tool}`} data-tool={kind} aria-label={textOf(lineId)}
      aria-pressed={brush.kind === kind && brush.id === id} onClick={() => pick({ kind, id }, lineId)}>
      {kind === "stamp" ? <Art id={id} /> : <span className={styles.paint} style={{ background: hexOf(id) }} />}
    </button>
  );

  return (
    <div className={styles.studio} data-done={game.done || undefined}>
      <div className={styles.paper}>
        <Drawing id={picture} fills={fills} stamps={stamps} onPaint={paint} onStick={stick} onPeel={brush.kind === "stamp" ? peel : undefined} />
        <span className={styles.pointer}><HelpHand show={game.showHand && !started} /></span>
      </div>
      <div className={styles.side} inert={game.done}>
        <div className={styles.tools}>
          {artColors.slice(0, tools.colors).map(({ id }) => tool("color", id, `art.color.${id}`))}
          {artStamps.slice(0, tools.stamps).map(({ id, nameId }) => tool("stamp", id, nameId))}
        </div>
        <div className={styles.finish} inert={!started}>
          <BigButton icon="done" onClick={() => game.complete(...closingLines(fills))}>{text["art.finish"]}</BigButton>
        </div>
      </div>
    </div>
  );
}

interface DrawingProps {
  id: string;
  fills?: Record<string, string>;
  stamps?: Stamp[];
  onPaint?: (region: string) => void;
  onStick?: (event: MouseEvent<SVGSVGElement>) => void;
  /** Có thì chạm vào hình đã dán để gỡ ra. */
  onPeel?: (event: MouseEvent, key: number) => void;
}

function Drawing({ id, fills = {}, stamps = [], onPaint, onStick, onPeel }: DrawingProps) {
  const { regions, details } = drawings[id]!;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} stroke="#3b2f2f" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" onClick={onStick}
      aria-hidden={onPaint ? undefined : true}>
      {Object.entries(regions).map(([region, d]) => (
        <path key={region} d={d} fill={hexOf(fills[region])} data-region={onPaint && region} role={onPaint && "button"}
          aria-label={onPaint && text["art.region"]} onClick={onPaint && (() => onPaint(region))} />
      ))}
      <g pointerEvents="none">{details}</g>
      {stamps.map((stamp) => (
        <g key={stamp.key} data-stamp={stamp.id} pointerEvents={onPeel ? "bounding-box" : "none"} onClick={onPeel && ((event) => onPeel(event, stamp.key))}>
          <svg x={stamp.x - STAMP_SIZE / 2} y={stamp.y - STAMP_SIZE / 2} width={STAMP_SIZE} height={STAMP_SIZE}><Art id={stamp.id} /></svg>
        </g>
      ))}
    </svg>
  );
}
