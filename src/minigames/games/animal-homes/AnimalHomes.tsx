import { useState } from "react";
import { textOf } from "../../../content";
import type { MiniGameProps } from "../../../contracts";
import { Art } from "../../../ui";
import { dragToTarget, gameStyles as shared, HelpHand, useRounds } from "../../kit";
import { createRounds, isHome, type Round } from "./rules";
import styles from "./AnimalHomes.module.css";

export default function AnimalHomes(props: MiniGameProps) {
  const [rounds] = useState(() => createRounds(props.level));
  const game = useRounds(props, rounds.map(({ animals }) => [animals.length === 1 ? `homes.ask.${animals[0]}` : "homes.instruction"]));
  return <HomeRound key={game.round} round={rounds[game.round]!} game={game} audio={props.audio} />;
}

function HomeRound({ round, game, audio }: { round: Round; game: ReturnType<typeof useRounds>; audio: MiniGameProps["audio"] }) {
  const [settled, setSettled] = useState<Record<string, string>>({}); // con vật -> nhà
  const [picked, setPicked] = useState<string | null>(null);
  const waiting = round.animals.filter((id) => !settled[id]);
  // Chỉ còn một bạn thì chọn sẵn: bé chỉ cần chạm vào nhà.
  const selected = waiting.length === 1 ? waiting[0]! : picked;
  const { help, showHand } = game;
  // Chỉ vào một nơi duy nhất, dù con vật ở được nhiều nơi.
  const pointAt = selected && round.homes.find((home) => isHome(selected, home));
  const helped = selected ?? waiting[0];

  function select(id: string) {
    game.act();
    if (selected === id) return;
    setPicked(id);
    audio.playSfx("tap");
    audio.speak(`homes.ask.${id}`);
  }

  function goHome(animal: string | null, home: string) {
    if (game.done) return;
    if (animal === null) return game.act();
    if (!isHome(animal, home)) return game.miss(`homes.wrong.${home}`, `homes.needs.${animal}`);
    setSettled({ ...settled, [animal]: home });
    setPicked(null);
    const line = `homes.right.${animal}.${home}`;
    if (waiting.length === 1) return game.complete(line);
    game.act();
    audio.playSfx("pop");
    audio.speak(line);
  }

  return (
    <div className={shared.board}>
      <div className={`${shared.row} ${styles.homes}`}>
        {round.homes.map((home) => (
          <button key={home} type="button" className={shared.item} data-target={home} aria-label={textOf(`homes.place.${home}`)}
            data-help={helped && isHome(helped, home) ? help : undefined} onClick={() => goHome(selected, home)}>
            <Art id={home} />
            <HelpHand show={showHand && home === pointAt} />
            <span className={styles.guests}>
              {round.animals.filter((id) => settled[id] === home).map((id) => <Art key={id} id={id} />)}
            </span>
          </button>
        ))}
      </div>
      <div className={`${shared.row} ${styles.animals}`}>
        {waiting.map((id) => (
          <button key={id} type="button" className={`${shared.item} ${shared.drag}`} data-piece={id} aria-label={textOf(`homes.animal.${id}`)}
            aria-pressed={selected === id} data-help={selected === null && id === waiting[0] ? help : undefined} onClick={() => select(id)} {...dragToTarget(() => select(id), (home) => goHome(id, home))}>
            <Art id={id} />
            <HelpHand show={showHand && selected === null && id === waiting[0]} />
          </button>
        ))}
      </div>
    </div>
  );
}
