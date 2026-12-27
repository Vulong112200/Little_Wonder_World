import { useState, type CSSProperties } from "react";
import { textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { dragToTarget, gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { createRounds, pieceViewBox, type PatternRound, type PuzzleRound } from "./rules";
import styles from "./JigsawPuzzle.module.css";

export default function JigsawPuzzle(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const game = useRounds(props, rounds.map(({ kind }) => [kind === "pattern" ? "puzzle.pattern" : "puzzle.ask"]));
  const round = rounds[game.round]!;
  return round.kind === "pattern"
    ? <Pattern key={game.round} round={round} game={game} />
    : <Puzzle key={game.round} round={round} sampleBeside={props.level === "medium" || props.level === "hard"} game={game} audio={props.audio} />;
}

/** Mẫu lặp: chưa đúng thì cùng đọc lại cả dãy, vì nghe nhịp lặp là cách dễ nhận ra nhất. */
function Pattern({ round: { shown, answer, choices }, game }: { round: PatternRound; game: ReturnType<typeof useRounds> }) {
  const choose = (id: string) =>
    id === answer ? game.complete(`puzzle.next.${id}`) : game.miss("puzzle.pattern-again", ...shown.map((shape) => `puzzle.name.${shape}`));
  return (
    <div className={shared.board}>
      <div className={styles.pattern}>
        {shown.map((id, i) => <span key={i}><Art id={id} /></span>)}
        <span className={styles.next}>{game.done && <Art id={answer} />}</span>
      </div>
      <div className={`${shared.row} ${styles.tray}`}>
        {choices.map((id) => (
          <button key={id} type="button" className={shared.item} data-piece={id} aria-label={textOf(`puzzle.name.${id}`)}
            data-help={id === answer ? game.help : undefined} onClick={() => choose(id)}>
            <Art id={id} />
            <HelpHand show={game.showHand && id === answer} />
          </button>
        ))}
      </div>
    </div>
  );
}

interface RoundProps {
  round: PuzzleRound;
  sampleBeside: boolean;
  game: ReturnType<typeof useRounds>;
  audio: MiniGameProps["audio"];
}

function Puzzle({ round, sampleBeside, game, audio }: RoundProps) {
  const [placed, setPlaced] = useState<readonly string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const { picture, cols, rows, slots, pieces } = round;
  const { help, showHand } = game;
  const firstLeft = pieces.find((id) => !placed.includes(id));

  function select(id: string) {
    if (selected !== id) {
      audio.playSfx("tap");
      if (!picture) void audio.speak(`puzzle.name.${id}`); // nhấc hình nào là nghe tên hình đó
    }
    game.act();
    setSelected(id);
  }

  function place(piece: string | null, slot: string) {
    if (game.done || placed.includes(slot)) return;
    if (piece === null) return game.act(); // chưa chọn mảnh: không tính là sai
    if (piece !== slot) {
      setSelected(null);
      return game.miss(picture ? "puzzle.wrong" : `puzzle.wrong.${slot}`);
    }
    const next = [...placed, slot];
    setPlaced(next);
    setSelected(null);
    if (next.length === slots.length) return game.complete(...(picture ? [`puzzle.done.${picture}`] : [`puzzle.right.${piece}`, "puzzle.done"]));
    game.act();
    audio.playSfx("pop");
    void audio.speak(picture ? "puzzle.right" : `puzzle.right.${piece}`);
  }

  const pieceArt = (id: string) =>
    picture ? <Art id={picture} viewBox={pieceViewBox(round, id)} /> : <Art id={id} />;
  const grid: CSSProperties = { gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` };

  return (
    <div className={shared.board}>
      <div className={styles.table}>
        <div className={picture ? styles.picture : styles.shapes} style={picture ? grid : undefined} data-done={game.done || undefined}>
          {slots.map((slot) => {
            const filled = placed.includes(slot);
            const isAnswer = slot === (selected ?? firstLeft);
            return (
              <button key={slot} type="button" className={styles.slot} data-target={slot} data-filled={filled || undefined}
                disabled={filled} aria-label={textOf("puzzle.slot")} data-help={isAnswer && !filled ? help : undefined}
                onClick={() => place(selected, slot)}>
                {/* Bóng hình: hình cơ bản luôn có; tranh ở mức easy có mẫu mờ, mức medium để mẫu bên cạnh. */}
                {(filled || !picture || !sampleBeside) && <span className={filled ? styles.full : styles.shadow}>{pieceArt(slot)}</span>}
                <HelpHand show={showHand && selected === slot} />
              </button>
            );
          })}
        </div>
        {sampleBeside && picture && <span className={styles.sample}><Art id={picture} /></span>}
      </div>

      <div className={`${shared.row} ${styles.tray}`}>
        {pieces.filter((id) => !placed.includes(id)).map((id) => (
          <button key={id} type="button" className={`${shared.item} ${shared.drag}`} data-piece={id} aria-label={textOf(picture ? "puzzle.piece" : `puzzle.name.${id}`)}
            aria-pressed={selected === id} data-help={selected === null && id === firstLeft ? help : undefined}
            onClick={() => select(id)} {...dragToTarget(() => select(id), (slot) => place(id, slot))}>
            {pieceArt(id)}
            <HelpHand show={showHand && selected === null && id === firstLeft} />
          </button>
        ))}
      </div>
    </div>
  );
}
