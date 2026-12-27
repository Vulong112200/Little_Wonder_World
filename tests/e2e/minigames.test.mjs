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

async function enter(options) {
  const page = await browser.newPage(options);
  await page.goto(server.url);
  await page.tap("Bắt đầu");
  await page.appears("Thư viện");
  return page;
}

/** Mức intro: 1, 2, 3 củ. Chỉ chạm. */
async function playCarrots(page) {
  for (let i = 0; i < 6; i++) await page.tap("Củ cà rốt");
  await page.sees("Hoan hô!");
}

describe("mini-game", { concurrency: true }, () => {
  test("từ thế giới: chơi xong về đúng khu, có dấu ấn; chơi lại không thêm sticker", async () => {
    const page = await enter();
    await page.tap("Sang Vườn Cà Rốt");
    await page.tap("Luống cà rốt");
    await page.tap("Để sau");
    await page.tap("Luống cà rốt");
    await page.tap("Chơi"); // lời mời
    await page.tap("Chơi"); // màn giới thiệu
    await playCarrots(page);
    await page.sees("Con có sticker mới!");
    await page.tap("Chơi lại");
    await page.tap("Chơi");
    await playCarrots(page);
    assert.equal(await page.evaluate("document.body.innerText.includes('sticker mới')"), false);
    await page.tap("Về làng");
    await page.appears("Bác Gấu");
    await page.sees("Cảm ơn con");
    assert.equal(await page.evaluate("Boolean(document.querySelector('[data-mark=garden-basket-full]'))"), true);
    const save = await page.readSave();
    assert.deepEqual(save.rewards.stickerIds, ["count-carrots-intro"]);
    assert.equal(save.games["count-carrots"].completedByLevel.intro, 2);
    assert.deepEqual(page.errors, []);
  });

  test("từ Thư viện: cùng trò, về Thư viện, dấu ấn vẫn có trong thế giới", async () => {
    const page = await enter({ width: 800, height: 1280 });
    await page.tap("Thư viện");
    await page.tap("Đếm cà rốt");
    await page.tap("Chơi");
    await page.tap("Chơi");
    await playCarrots(page);
    await page.tap("Về thư viện");
    await page.appears("Đếm cà rốt");
    await page.tap("Về làng");
    await page.tap("Sang Vườn Cà Rốt");
    await page.waitFor("Boolean(document.querySelector('[data-mark=garden-basket-full]'))");
    assert.deepEqual(page.errors, []);
  });

  test("thoát giữa chừng từ cả hai lối vào, kể cả bằng nút Back; chạm liên tục chỉ mở một phiên", async () => {
    const page = await enter();
    await page.tap("Thư viện");
    await page.tap("Đếm cà rốt");
    await page.evaluate(`(() => { const b = ${page.find("Chơi")}; b.click(); b.click(); b.click(); })()`);
    await page.tap("Chơi");
    await page.tap("Củ cà rốt");
    await page.tap("Tạm dừng");
    assert.equal(await page.has("Củ cà rốt"), false, "đang tạm dừng thì không chạm được trò chơi");
    await page.tap("Chơi tiếp");
    await page.evaluate("history.back()");
    await page.appears("Đếm cà rốt");
    await page.tap("Về làng");

    await page.tap("Sang Vườn Cà Rốt");
    await page.tap("Luống cà rốt");
    await page.tap("Chơi");
    await page.tap("Về làng");
    await page.appears("Bác Gấu");
    const save = await page.readSave();
    assert.deepEqual(save.recentSessions.map((s) => s.outcome), ["exited", "exited"]);
    assert.deepEqual(save.rewards.stickerIds, []);
    assert.deepEqual(page.errors, []);
  });
});
