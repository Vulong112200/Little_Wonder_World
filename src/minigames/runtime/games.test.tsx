import { Suspense } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { activityOf, artColors, artPictures, artStamps, artTools, animalHomes, animals, foods, areas, findItems, paintedShapes, paints, puzzlePictures, puzzleShapes, skills, stickers, stickerIdFor, textOf } from "../../content";
import { LEVELS } from "../../contracts";
import { hasArt } from "../../ui";
import { helpFor, supportFor } from "../kit";
import { drawings } from "../games/art-corner/pictures";
import { addStamp, closingLines, picturesFor, type Stamp } from "../games/art-corner/rules";
import { createRounds as homeRounds, hintOf, isHome, promptOf as homePrompt } from "../games/animal-homes/rules";
import { correctionOf, createRounds as findRounds, praiseOf, promptOf as findPrompt } from "../games/find-objects/rules";
import { createRounds as puzzleRounds, pieceViewBox, type PuzzleRound } from "../games/jigsaw-puzzle/rules";
import { miniGames } from "./registry";
import { createSession } from "./session";

const REPEAT = Array.from({ length: 40 }, (_, i) => i);
const audio = { speak: async () => {}, playSfx() {}, stopVoice() {} };

// Hợp đồng chung, tự chạy cho mọi trò trong registry. Chơi hết, thoát, tạm dừng: tests/e2e/minigames.test.mjs.
describe.each(miniGames)("hợp đồng: $id", (game) => {
  test("đủ chữ, hình, sticker và đúng một lối vào trong thế giới", () => {
    for (const id of [game.titleId, game.instructionLineId, `invite.${game.id}`]) expect(textOf(id), id).not.toBe("");
    for (const id of [game.thumbnailAssetId, game.hostAssetId, game.backgroundAssetId]) expect(hasArt(id), id).toBe(true);
    for (const level of LEVELS) expect(stickers.map(({ id }) => id)).toContain(stickerIdFor(game.id, level));
    const entries = areas.flatMap(({ objects }) => objects).filter((o) => o.kind === "activity" && o.gameId === game.id);
    expect(entries).toHaveLength(1);
    expect(activityOf(game.id)?.thanksLineId).toBeTruthy();
    for (const level of LEVELS) {
      expect(game.skillIds[level].length, level).toBeGreaterThan(0);
      game.skillIds[level].forEach((id) => expect(skills.map((skill) => skill.id)).toContain(id));
    }
  });

  test.each(LEVELS)("render được ở mức %s, mọi nút có nhãn; chỉ lần đầu có đúng một bàn tay làm mẫu", async (level) => {
    const { default: Game } = await game.load();
    const render = async (instructionLineId: string | null) => {
      const stream = await renderToReadableStream(
        <Suspense>
          <Game level={level} paused={false} instructionLineId={instructionLineId} audio={audio} onRoundComplete={() => {}} onFinish={() => {}} />
        </Suspense>,
        { onError: (error) => { throw error; } },
      );
      return new Response(stream).text();
    };
    expect((await render(game.instructionLineId)).match(/data-hand/g)).toHaveLength(1);
    const html = await render(null);
    expect(html).not.toContain("data-hand");
    const buttons = html.match(/<button[^>]*>/g) ?? [];
    expect(buttons.length).toBeGreaterThan(0);
    buttons.forEach((button) => expect(button).toMatch(/aria-label="[^"]+"/));
  });
});

test("mọi hoạt động trong thế giới đều có trò", () => {
  areas.flatMap(({ objects }) => objects).forEach((o) => {
    if (o.kind === "activity") expect(miniGames.map(({ id }) => id)).toContain(o.gameId);
  });
  stickers.forEach(({ assetId, titleId }) => {
    expect(hasArt(assetId), assetId).toBe(true);
    expect(textOf(titleId), titleId).not.toBe("");
  });
  // Dấu ấn thêm theo mức dùng ID sticker, nên phải trùng một sticker có thật.
  areas.forEach(({ objects, marks }) => {
    const flags = objects.flatMap((o) => (o.kind === "activity" ? o.completedFlag : []));
    marks.filter(({ flag }) => !flags.includes(flag)).forEach(({ flag }) => expect(stickers.map((s) => s.id)).toContain(flag));
  });
  const found = areas.flatMap(({ objects }) => objects).flatMap((o) => (o.kind === "prop" && o.stickerId) || []);
  expect(found).toHaveLength(8);
  found.forEach((id) => expect(stickers.map((s) => s.id)).toContain(id));
});

test("tìm đồ vật: đủ lượt, lựa chọn không trùng, luôn có đáp án; intro khác nhóm hẳn", () => {
  const group = (id: string) => findItems.find((item) => item.id === id)!.group;
  REPEAT.forEach(() => {
    for (const [level, rounds, choices] of [["intro", 4, 2], ["easy", 5, 3], ["medium", 5, 3]] as const) {
      const made = findRounds(level);
      expect(made).toHaveLength(rounds);
      expect(new Set(made.map(({ target }) => target.item)).size).toBe(rounds);
      for (const round of made) {
        expect(new Set(round.choices.map(({ item }) => item)).size).toBe(choices);
        expect(round.choices).toContain(round.target);
        if (level === "intro") expect(group(round.choices[0]!.item)).not.toBe(group(round.choices[1]!.item));
      }
    }
  });
  REPEAT.forEach(() => {
    const made = findRounds("hard");
    expect(made).toHaveLength(4);
    for (const round of made) {
      expect(new Set(round.choices.map(({ place }) => place)).size).toBe(3);
      expect(round.choices.filter(({ item }) => item === round.target.item)).toHaveLength(2); // chỉ nghe tên đồ thì chưa đủ
      [findPrompt(round), praiseOf(round), ...round.choices.map((choice) => correctionOf(round, choice))].flat()
        .forEach((id) => expect(textOf(id), id).not.toBe(""));
      round.choices.forEach(({ item }) => expect(hasArt(item), item).toBe(true));
    }
  });
  const ids = [...findItems.map(({ id }) => id), ...paintedShapes.flatMap((s) => paints.map((p) => `${s.id}-${p.id}`))];
  ids.forEach((id) => {
    expect(hasArt(id), id).toBe(true);
    expect(textOf(`find.ask.${id}`)).not.toBe("");
  });
});

test("bé chỉ chạm đoán thì hầu như không được tính là tự làm được", () => {
  // Không chạm lại ô đã sai: số lần sai là vị trí của đáp án trong thứ tự chạm ngẫu nhiên.
  const guess = (choices: number) => supportFor(Math.floor(Math.random() * choices));
  const unaided = (rounds: number, choices: number) => {
    let count = 0;
    for (let i = 0; i < 4000; i++) {
      const session = createSession("s", "g", "intro");
      for (let r = 0; r < rounds; r++) session.roundComplete({ support: guess(choices) });
      if (session.finish()!.support === "none") count++;
    }
    return count / 4000;
  };
  // Lên mức cần 3 phiên liên tiếp như vậy.
  expect(unaided(findRounds("intro").length, 2) ** 3).toBeLessThan(0.05);
  expect(unaided(homeRounds("intro").length, 2) ** 3).toBeLessThan(0.05);
  expect(unaided(findRounds("easy").length, 3) ** 3).toBeLessThan(0.01);
});

test("gợi ý hiện dần; mức ghi lại thì tính ngay từ lần chưa đúng đầu tiên", () => {
  expect([0, 1, 2, 3].map(helpFor)).toEqual(["none", "none", "some", "much"]);
  expect([0, 1, 2, 3].map((misses) => supportFor(misses))).toEqual(["none", "some", "some", "much"]);
  expect(supportFor(0, helpFor(1))).toBe("none"); // chỉ đọc lại đề
  expect(supportFor(0, helpFor(2))).toBe("some"); // đã làm nổi bật đáp án
});

test("ghép hình: mảnh khớp chỗ trống, cắt tranh phủ kín không chồng", () => {
  REPEAT.forEach(() => {
    for (const [level, counts] of [["intro", [2, 3, 3]], ["easy", [2, 3, 3]], ["medium", [4, 4]]] as const) {
      const made = puzzleRounds(level) as PuzzleRound[];
      expect(made.map(({ slots }) => slots.length)).toEqual(counts);
      made.forEach(({ slots, pieces }) => expect([...pieces].sort()).toEqual([...slots].sort()));
    }
  });
  REPEAT.forEach(() => {
    const made = puzzleRounds("hard");
    expect(made.map(({ kind }) => kind)).toEqual(["pattern", "pattern", "pattern", "puzzle"]);
    for (const round of made) {
      if (round.kind !== "pattern") continue;
      const all = [...round.shown, round.answer];
      const lengths = [2, 3].filter((n) => all.every((id, i) => i < n || id === all[i - n]));
      expect(lengths).toHaveLength(1); // đúng một quy luật
      expect(round.shown.length).toBeGreaterThanOrEqual(lengths[0]! * 2);
      expect(round.choices).toContain(round.answer);
      expect(new Set(round.choices).size).toBeGreaterThanOrEqual(2);
      expect(textOf(`puzzle.next.${round.answer}`)).not.toBe("");
    }
  });
  const [round] = puzzleRounds("medium") as PuzzleRound[];
  expect(["0", "1", "2", "3"].map((slot) => pieceViewBox(round!, slot))).toEqual(["0 0 200 150", "200 0 200 150", "0 150 200 150", "200 150 200 150"]);
  [...puzzleShapes, ...puzzlePictures].forEach(({ id }) => expect(hasArt(id), id).toBe(true));
  puzzleShapes.forEach(({ id }) => ["name", "right", "wrong"].forEach((line) => expect(textOf(`puzzle.${line}.${id}`)).not.toBe("")));
});

test("góc tô màu: mức nào cũng có ba tranh để chọn, đủ nét vẽ, màu và tên", () => {
  for (const level of LEVELS) {
    expect(new Set(picturesFor(level).map(({ id }) => id)).size).toBe(3);
    expect(artColors.length).toBeGreaterThanOrEqual(artTools[level].colors);
    expect(artStamps.length).toBeGreaterThanOrEqual(artTools[level].stamps);
  }
  expect(Object.keys(drawings).sort()).toEqual(artPictures.map(({ id }) => id).sort());
  artPictures.forEach(({ id }) => expect(textOf(`art.picture.${id}`)).not.toBe(""));
  artStamps.forEach(({ id, nameId }) => expect(hasArt(id) && textOf(nameId), id).toBeTruthy());
});

test("góc tô màu: hình dán luôn nằm trong tranh; câu kết đọc đúng màu đã dùng", () => {
  let stamps: Stamp[] = [];
  for (let i = 0; i < 40; i++) stamps = addStamp(stamps, "star", i % 2 ? -50 : 900, 0);
  expect(stamps).toHaveLength(30);
  expect(new Set(stamps.map(({ key }) => key)).size).toBe(30);
  stamps.forEach(({ x, y }) => expect(x >= 28 && x <= 372 && y >= 28 && y <= 272).toBe(true));
  expect(closingLines({})).toEqual(["art.done"]);
  expect(closingLines({ body: "red", tail: "blue", fin: "red" })).toEqual(["art.done", "art.colors", "art.color.red", "art.color.blue"]);
  expect(closingLines({ a: "red", b: "blue", c: "pink", d: "green", e: "brown" })).toHaveLength(6);
});

test("nhà của động vật: mỗi con luôn có nhà đúng, nhà sai không lẫn đáp án đúng khác", () => {
  REPEAT.forEach(() => {
    for (const [level, rounds, homes] of [["intro", 3, 2], ["easy", 4, 3], ["medium", 2, 3], ["hard", 4, undefined]] as const) {
      const made = homeRounds(level);
      expect(made).toHaveLength(rounds);
      for (const round of made) {
        expect(new Set(round.homes).size).toBe(homes ?? (round.animals.length === 1 ? 4 : 3));
        expect(round.animals.length).toBe(level === "medium" || round.homes.length === 3 && level === "hard" ? 3 : 1);
        [homePrompt(round), ...round.animals.flatMap((id) => [homePrompt(round, id), hintOf(round, id)])].forEach((id) => expect(textOf(id), id).not.toBe(""));
        round.animals.forEach((id) => {
          const right = round.homes.filter((home) => isHome(id, home));
          expect(right.length).toBeGreaterThanOrEqual(1);
          if (round.animals.length === 1) expect(right).toHaveLength(1);
        });
      }
    }
  });
  expect(isHome("bird", "home-tree-hole")).toBe(true); // nhiều đáp án đúng
  // Lời giải thích không được nói lộ tên nơi ở: bé tự nghĩ ra.
  animals.forEach(({ id, homes, eats }) => {
    animalHomes.filter((home) => home.id in homes).forEach(({ name }) => expect(textOf(`homes.needs.${id}`)).not.toContain(name));
    foods.filter((food) => eats && food.id in eats).forEach(({ name }) => expect(textOf(`homes.likes.${id}`)).not.toContain(name));
  });
  animals.forEach(({ id, homes, eats }) => Object.keys({ ...homes, ...eats }).forEach((home) => {
    expect(hasArt(home) && hasArt(id)).toBe(true);
    expect(textOf(`homes.right.${id}.${home}`)).not.toBe("");
  }));
});
