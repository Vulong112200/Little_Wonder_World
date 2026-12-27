import { Suspense } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { activityOf, animalHomes, animals, areas, findItems, paintedShapes, paints, puzzlePictures, puzzleShapes, stickers, stickerIdFor, textOf } from "../../content";
import type { Level } from "../../contracts";
import { hasArt } from "../../ui";
import { helpFor, supportFor } from "../kit";
import { createRounds as homeRounds, isHome } from "../games/animal-homes/rules";
import { createRounds as findRounds } from "../games/find-objects/rules";
import { createRounds as puzzleRounds, pieceViewBox } from "../games/jigsaw-puzzle/rules";
import { miniGames } from "./registry";
import { createSession } from "./session";

const LEVELS: Level[] = ["intro", "easy", "medium"];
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
    for (const level of LEVELS) expect(game.skillIds[level].length, level).toBeGreaterThan(0);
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
      expect(new Set(made.map(({ target }) => target)).size).toBe(rounds);
      for (const round of made) {
        expect(new Set(round.choices).size).toBe(choices);
        expect(round.choices).toContain(round.target);
        if (level === "intro") expect(group(round.choices[0]!)).not.toBe(group(round.choices[1]!));
      }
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
      const made = puzzleRounds(level);
      expect(made.map(({ slots }) => slots.length)).toEqual(counts);
      made.forEach(({ slots, pieces }) => expect([...pieces].sort()).toEqual([...slots].sort()));
    }
  });
  const [round] = puzzleRounds("medium");
  expect(["0", "1", "2", "3"].map((slot) => pieceViewBox(round!, slot))).toEqual(["0 0 200 150", "200 0 200 150", "0 150 200 150", "200 150 200 150"]);
  [...puzzleShapes, ...puzzlePictures].forEach(({ id }) => expect(hasArt(id), id).toBe(true));
  puzzleShapes.forEach(({ id }) => ["name", "right", "wrong"].forEach((line) => expect(textOf(`puzzle.${line}.${id}`)).not.toBe("")));
});

test("nhà của động vật: mỗi con luôn có nhà đúng, nhà sai không lẫn đáp án đúng khác", () => {
  REPEAT.forEach(() => {
    for (const [level, rounds, homes] of [["intro", 3, 2], ["easy", 4, 3], ["medium", 2, 3]] as const) {
      const made = homeRounds(level);
      expect(made).toHaveLength(rounds);
      for (const round of made) {
        expect(new Set(round.homes).size).toBe(homes);
        round.animals.forEach((id) => {
          const right = round.homes.filter((home) => isHome(id, home));
          expect(right.length).toBeGreaterThanOrEqual(1);
          if (level !== "medium") expect(right).toHaveLength(1);
        });
      }
    }
  });
  expect(isHome("bird", "home-tree-hole")).toBe(true); // nhiều đáp án đúng
  // Lời giải thích không được nói lộ tên nơi ở: bé tự nghĩ ra.
  animals.forEach(({ id, homes }) => animalHomes.filter((home) => home.id in homes)
    .forEach(({ name }) => expect(textOf(`homes.needs.${id}`)).not.toContain(name)));
  animals.forEach(({ id, homes }) => Object.keys(homes).forEach((home) => {
    expect(hasArt(home) && hasArt(id)).toBe(true);
    expect(textOf(`homes.right.${id}.${home}`)).not.toBe("");
  }));
});
