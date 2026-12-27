import { useState, type CSSProperties } from "react";
import { textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { createRounds } from "./rules";

const SIZE = { "--size": "40cqmin" } as CSSProperties;

export default function FindObjects(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const game = useRounds(props, rounds.map(({ target }) => [`find.ask.${target}`]));
  const { target, choices } = rounds[game.round]!;

  function choose(id: string) {
    if (id === target) game.complete(`find.right.${id}`);
    else game.miss(`find.this.${id}`, `find.again.${target}`); // chạm nào cũng học được một từ
  }

  return (
    <div className={shared.board}>
      <div key={game.round} className={shared.row} style={SIZE}>
        {choices.map((id) => (
          <button key={id} type="button" className={shared.item} data-piece={id} aria-label={textOf(`find.name.${id}`)}
            aria-pressed={game.done && id === target} data-help={id === target ? game.help : undefined} onClick={() => choose(id)}>
            <Art id={id} />
            <HelpHand show={game.showHand && id === target} />
          </button>
        ))}
      </div>
    </div>
  );
}
