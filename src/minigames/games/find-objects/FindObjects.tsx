import { useState, type CSSProperties } from "react";
import { roomPlaces, textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { correctionOf, createRounds, praiseOf, promptOf, type Choice } from "./rules";
import styles from "./FindObjects.module.css";

const SIZE = { "--size": "40cqmin" } as CSSProperties;

export default function FindObjects(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const game = useRounds(props, rounds.map(promptOf));
  const round = rounds[game.round]!;

  const button = (choice: Choice) => {
    const right = choice === round.target;
    const place = roomPlaces.find(({ id }) => id === choice.place);
    const label = [`find.name.${choice.item}`, ...(place ? [`find.place.${place.id}`] : [])].map(textOf).join(" ");
    return (
      <button key={`${choice.item} ${choice.place}`} type="button" className={`${shared.item} ${place ? styles.placed : ""}`} data-piece={choice.item}
        style={place && { left: `${place.x / 8}%`, top: `${place.y / 5}%` }} aria-label={label}
        aria-pressed={game.done && right} data-help={right ? game.help : undefined}
        onClick={() => (right ? game.complete(...praiseOf(round)) : game.miss(...correctionOf(round, choice)))}>
        <Art id={choice.item} />
        <HelpHand show={game.showHand && right} />
      </button>
    );
  };

  return (
    <div className={shared.board}>
      {round.target.place ? (
        <div key={game.round} className={styles.room}>
          <Art id="duck-room" />
          {round.choices.map(button)}
        </div>
      ) : (
        <div key={game.round} className={shared.row} style={SIZE}>{round.choices.map(button)}</div>
      )}
    </div>
  );
}
