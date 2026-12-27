import { useState } from "react";
import { textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { createRounds, pick, type Round } from "./rules";
import styles from "./CountCarrots.module.css";

export default function CountCarrots(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const free = props.level === "medium";
  const game = useRounds(props, rounds.map(({ target }) => [free ? `carrots.take.${target}` : "carrots.pick"]));
  // key: mỗi lượt bắt đầu với luống mới.
  return <CarrotRound key={game.round} round={rounds[game.round]!} free={free} game={game} audio={props.audio} />;
}

interface RoundProps {
  round: Round;
  free: boolean;
  game: ReturnType<typeof useRounds>;
  audio: MiniGameProps["audio"];
}

function CarrotRound({ round: { target, field, cards }, free, game, audio }: RoundProps) {
  const [picked, setPicked] = useState<readonly number[]>([]);
  const [recount, setRecount] = useState(0);
  const counted = !free && picked.length === target;
  const { help, showHand } = game;

  function take(id: number) {
    const next = pick(picked, id);
    if (game.done || next === picked) return;
    game.act();
    setPicked(next);
    audio.playSfx("pop");
    const count = `count.${next.length}`;
    if (free || next.length < target) audio.speak(count);
    else if (cards) audio.speak(count, "carrots.how-many");
    else game.complete(count, `carrots.done.${target}`);
  }

  function giveBack(id: number) {
    if (game.done) return;
    game.act();
    setPicked(picked.filter((other) => other !== id));
    audio.playSfx("soft");
  }

  function answer(count: number) {
    if (count === target) return game.complete(`carrots.done.${target}`);
    setRecount(recount + 1);
    game.miss("carrots.recount");
  }

  // Mức gợi ý chỉ vào đúng bước tiếp theo.
  const nextInField = free ? picked.length < target : true;
  const firstLeft = Array.from({ length: field }, (_, id) => id).find((id) => !picked.includes(id));

  return (
    <div className={shared.board}>
      <div className={styles.field}>
        {free && <NumberCard count={target} />}
        {counted && cards ? (
          <div className={shared.row}>
            {cards.map((count) => (
              <button key={count} type="button" className={shared.item} data-card={count} aria-label={textOf(`count.${count}`)}
                data-help={count === target ? help : undefined} onClick={() => answer(count)}>
                <NumberCard count={count} />
                <HelpHand show={showHand && count === target} />
              </button>
            ))}
          </div>
        ) : (
          <div className={shared.row}>
            {Array.from({ length: field }, (_, id) => (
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
        <div key={recount} className={styles.inBasket} data-recount={recount > 0 || undefined}>
          {picked.map((id, index) =>
            free ? (
              <button key={id} type="button" className={styles.small} style={{ animationDelay: `${index * 0.5}s` }} aria-label={textOf("carrots.in-basket")}
                data-help={picked.length > target && index === picked.length - 1 ? help : undefined} onClick={() => giveBack(id)}>
                <Art id="carrot" />
                <HelpHand show={showHand && picked.length > target && index === picked.length - 1} />
              </button>
            ) : (
              <span key={id} className={styles.small} style={{ animationDelay: `${index * 0.5}s` }}><Art id="carrot" /></span>
            ),
          )}
        </div>
        {free ? (
          <button type="button" className={shared.item} aria-label={textOf("carrots.basket")}
            data-help={picked.length === target ? help : undefined} onClick={() => answer(picked.length)}>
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

/** Chữ số luôn đi kèm chấm tròn: số lượng trước, ký hiệu sau (docs/02 §5). */
function NumberCard({ count }: { count: number }) {
  return (
    <span className={styles.card}>
      <span>{count}</span>
      <svg viewBox="0 0 100 24" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <circle key={i} cx={50 + (i - (count - 1) / 2) * 19} cy="12" r="7.500" />)}
      </svg>
    </span>
  );
}
