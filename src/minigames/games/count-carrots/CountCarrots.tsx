import { useState, type CSSProperties } from "react";
import { textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { createRounds, pick, promptOf, type CompareRound, type PickRound } from "./rules";
import styles from "./CountCarrots.module.css";

type Game = ReturnType<typeof useRounds>;
interface RoundProps<R> {
  round: R;
  game: Game;
  audio: MiniGameProps["audio"];
}

export default function CountCarrots(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const game = useRounds(props, rounds.map(promptOf));
  const round = rounds[game.round]!;
  // key: mỗi lượt bắt đầu với luống mới.
  return "groups" in round
    ? <Compare key={game.round} round={round} game={game} audio={props.audio} />
    : <CarrotRound key={game.round} round={round} game={game} audio={props.audio} />;
}

const range = (length: number) => Array.from({ length }, (_, id) => id);
/** Nhiều củ thì vẽ nhỏ lại, xếp mỗi hàng năm củ để dễ đếm. */
const fieldStyle = (count: number): CSSProperties | undefined => (count > 5 ? { "--size": "17cqmin", "--per-row": 5 } as CSSProperties : undefined);

function CarrotRound({ round: { kind, start, target, field, cards, answer }, game, audio }: RoundProps<PickRound>) {
  const [picked, setPicked] = useState<readonly number[]>([]);
  const [recount, setRecount] = useState(0);
  const free = kind === "take";
  const counted = !free && picked.length === target;
  const { help, showHand } = game;

  function take(id: number) {
    const next = pick(picked, id);
    if (game.done || counted || next === picked) return;
    game.act();
    setPicked(next);
    audio.playSfx("pop");
    const count = `count.${start + next.length}`;
    if (free || next.length < target) void audio.speak(count);
    else if (cards) void audio.speak(count, kind === "left" ? "carrots.how-many-left" : "carrots.how-many");
    else game.complete(count, `carrots.done.${answer}`);
  }

  function giveBack(id: number) {
    if (game.done) return;
    game.act();
    setPicked(picked.filter((other) => other !== id));
    audio.playSfx("soft");
  }

  function reply(count: number) {
    if (count === (free ? target : answer)) return game.complete(kind === "left" ? `carrots.left.${answer}` : `carrots.done.${answer}`);
    setRecount(recount + 1);
    game.miss("carrots.recount");
  }

  // Mức gợi ý chỉ vào đúng bước tiếp theo.
  const nextInField = free ? picked.length < target : true;
  const waiting = range(field).filter((id) => !picked.includes(id));
  const firstLeft = waiting[0];

  return (
    <div className={shared.board}>
      <div className={styles.field} style={fieldStyle(field)}>
        {free && <NumberCard count={target} />}
        {counted && cards ? (
          <>
            {kind === "left" && (
              <div key={recount} className={styles.inBasket} data-recount={recount > 0 || undefined}>
                {waiting.map((id, index) => <Counted key={id} index={index} />)}
              </div>
            )}
            <div className={shared.row}>
              {cards.map((count) => (
                <button key={count} type="button" className={shared.item} style={{ "--size": "23cqmin" } as CSSProperties} data-card={count}
                  aria-label={textOf(`count.${count}`)} data-help={count === answer ? help : undefined} onClick={() => reply(count)}>
                  <NumberCard count={count} />
                  <HelpHand show={showHand && count === answer} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className={`${shared.row} ${styles.patch}`}>
            {range(field).map((id) => (
              <button key={id} type="button" className={shared.item} disabled={picked.includes(id)} aria-label={textOf("carrots.carrot")}
                data-help={nextInField && id === firstLeft ? help : undefined} onClick={() => take(id)}>
                <Art id="carrot" />
                <HelpHand show={showHand && nextInField && id === firstLeft} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.basketRow}>
        <div key={recount} className={styles.inBasket} data-recount={(recount > 0 && kind !== "left") || undefined}>
          {range(start).map((index) => <Counted key={`start-${index}`} index={index} />)}
          {picked.map((id, index) =>
            free ? (
              <button key={id} type="button" className={styles.small} style={{ animationDelay: `${index * 0.5}s` }} aria-label={textOf("carrots.in-basket")}
                data-help={picked.length > target && index === picked.length - 1 ? help : undefined} onClick={() => giveBack(id)}>
                <Art id="carrot" />
                <HelpHand show={showHand && picked.length > target && index === picked.length - 1} />
              </button>
            ) : <Counted key={id} index={start + index} />,
          )}
        </div>
        {free ? (
          <button type="button" className={shared.item} aria-label={textOf("carrots.basket")}
            data-help={picked.length === target ? help : undefined} onClick={() => reply(picked.length)}>
            <Art id="basket" />
            <HelpHand show={showHand && picked.length === target} />
          </button>
        ) : (
          <span className={styles.basket}><Art id="basket" /></span>
        )}
      </div>
    </div>
  );
}

/** So sánh: chạm vào cả nhóm. Sau khi chưa đúng, từng củ sáng lên lần lượt để bé đếm. */
function Compare({ round: { kind, groups, answer }, game }: RoundProps<CompareRound>) {
  const [recount, setRecount] = useState(0);
  function choose(count: number) {
    if (count === answer) return game.complete(`carrots.${kind}-right`);
    setRecount(recount + 1);
    game.miss("carrots.compare-again", `carrots.${kind}`);
  }
  return (
    <div className={shared.board}>
      <div className={shared.row}>
        {groups.map((count) => (
          <button key={count} type="button" className={`${shared.item} ${styles.group}`} data-card={count} aria-label={textOf(`carrots.group.${count}`)}
            aria-pressed={game.done && count === answer} data-help={count === answer ? game.help : undefined} onClick={() => choose(count)}>
            <span key={recount} className={styles.pile} data-recount={recount > 0 || undefined}>
              {range(count).map((index) => <Counted key={index} index={index} />)}
            </span>
            <HelpHand show={game.showHand && count === answer} />
          </button>
        ))}
      </div>
    </div>
  );
}

const Counted = ({ index }: { index: number }) => (
  <span className={styles.small} style={{ animationDelay: `${index * 0.5}s` }}><Art id="carrot" /></span>
);

/** Chữ số luôn đi kèm chấm tròn: số lượng trước, ký hiệu sau (docs/02 §5). Mỗi hàng năm chấm. */
function NumberCard({ count }: { count: number }) {
  const rows = Math.ceil(count / 5);
  return (
    <span className={styles.card}>
      <span>{count}</span>
      <svg viewBox={`0 0 100 ${rows * 20 + 4}`} style={{ height: `${rows * 3.4 + 0.6}cqmin` }} aria-hidden="true">
        {range(count).map((i) => {
          const inRow = Math.min(5, count - Math.floor(i / 5) * 5);
          return <circle key={i} cx={50 + ((i % 5) - (inRow - 1) / 2) * 19} cy={12 + Math.floor(i / 5) * 20} r="7.5" />;
        })}
      </svg>
    </span>
  );
}
