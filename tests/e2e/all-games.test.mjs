// Chơi hết mọi trò ở mọi mức chỉ bằng chạm, thử cả đáp án sai: sai không bao giờ làm kẹt.
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { launch, serve } from "./browser.mjs";

let server;
let browser;
before(async () => {
  [server, browser] = await Promise.all([serve(), launch()]);
});
after(async () => {
  await browser?.close();
  await server?.close();
});

const GAMES = {
  "count-carrots": "Đếm cà rốt", "find-objects": "Tìm đồ vật", "jigsaw-puzzle": "Ghép hình", "animal-homes": "Nhà của động vật", "art-corner": "Góc tô màu",
};

async function openGame(gameId, level, options) {
  const page = await browser.newPage(options);
  await page.goto(server.url);
  await page.tap("Bắt đầu");
  await page.appears("Thư viện");
  await page.waitFor(`indexedDB.databases().then((all) => all.length > 0)`);
  await page.sleep(150);
  const save = await page.readSave();
  await page.writeSave("current", { ...save, settings: { ...save.settings, lockedLevel: { [gameId]: level } } });
  await page.reload();
  await page.tap("Bắt đầu");
  await page.tap("Thư viện");
  await page.tap(GAMES[gameId]);
  await page.tap("Chơi");
  return page;
}

const finished = (page) => page.evaluate("document.body.innerText.includes('Hoan hô!')");

const cases = Object.keys(GAMES).flatMap((gameId) => ["intro", "easy", "medium", "hard"].map((level) => [gameId, level]));
describe("chơi hết", { concurrency: 6 }, () => {
  for (const [gameId, level] of cases) {
    test(`${gameId} ${level}`, async () => {
      const page = await openGame(gameId, level);
      const until = Date.now() + 60_000; // mỗi lượt chờ đọc xong lời khen
      for (let i = 0; !(await finished(page)); i++) {
        if (Date.now() > until) throw new Error(`Kẹt: ${await page.evaluate("document.body.innerText")}`);
        if (gameId === "count-carrots") {
          await page.tapSelector("button[aria-label='Củ cà rốt']");
          await page.tapSelector("[data-card]", i);
          await page.tapSelector("button[aria-label='Giỏ cà rốt']");
        } else if (gameId === "art-corner") {
          if (await page.tapSelector("[data-picture]", i)) continue;
          await page.tapSelector("[data-tool]", i * 5);
          await page.tapSelector("[data-region]", i);
          if (i > 12 && (await page.has("Xong"))) await page.tap("Xong");
        } else {
          await page.tapSelector("[data-piece]", Math.floor(Math.random() * 12));
          await page.tapSelector("[data-target]", Math.floor(Math.random() * 12));
        }
        await page.sleep(60);
      }
      await page.sleep(150);
      const save = await page.readSave();
      assert.equal(save.games[gameId].completedByLevel[level], 1);
      assert.deepEqual(save.rewards.stickerIds, [`${gameId}-${level}`]);
      assert.deepEqual(page.errors, []);
    });
  }

  test("góc tô màu: tô, tô lại, dán, gỡ; chưa làm gì thì chưa có nút Xong", async () => {
    const page = await openGame("art-corner", "medium");
    await page.waitFor("Boolean(document.querySelector('[data-picture]'))");
    await page.tapSelector("[data-picture]", 0);
    await page.appears("Màu đỏ!");
    assert.equal(await page.has("Xong"), false);
    const fill = () => page.evaluate("document.querySelector('[data-region]').getAttribute('fill')");
    const corner = await page.evaluate("(() => { const r = document.querySelector('[data-region]').ownerSVGElement.getBoundingClientRect(); return { x: r.x + r.width * 0.06, y: r.y + r.height * 0.5 }; })()");
    const before = await fill();
    await page.tapAt(corner.x, corner.y);
    const red = await fill();
    await page.tap("Màu vàng!");
    await page.tapAt(corner.x, corner.y);
    assert.equal(new Set([before, red, await fill()]).size, 3, "tô được và tô lại được");
    const stamps = () => page.evaluate("document.querySelectorAll('[data-stamp]').length");
    await page.tap("Ngôi sao");
    await page.tapAt(corner.x, corner.y);
    assert.equal(await stamps(), 1);
    await page.tapSelector("[data-stamp]", 0);
    assert.equal(await stamps(), 0, "chạm lại thì gỡ ra");
    await page.tap("Xong");
    await page.sees("Đây là bức tranh của con!");
    await page.sees("Hoan hô!");
    assert.deepEqual(page.errors, []);
  });

  test("kéo thả là cách phụ cũng làm được", async () => {
    const page = await openGame("jigsaw-puzzle", "intro");
    await page.waitFor("Boolean(document.querySelector('[data-piece]'))");
    const id = await page.evaluate("document.querySelector('[data-piece]').dataset.piece");
    await page.drag(await page.center(`[data-piece='${id}']`), await page.center(`[data-target='${id}']`));
    await page.waitFor(`document.querySelector("[data-target='${id}']").hasAttribute("data-filled")`);
    assert.deepEqual(page.errors, []);
  });
});
