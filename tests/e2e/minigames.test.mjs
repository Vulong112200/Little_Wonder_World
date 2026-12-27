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
    await page.tap("Chơi"); // lời mời, rồi vào thẳng trò
    await page.waitFor("Boolean(document.querySelector('[data-hand]'))", "bàn tay làm mẫu lần đầu");
    await playCarrots(page);
    await page.sees("Con có sticker mới!");
    assert.equal(await page.has("Chơi lại"), false, "vừa hiện ra thì chưa nhận chạm");
    await page.tap("Chơi lại");
    await page.appears("Củ cà rốt");
    assert.equal(await page.evaluate("Boolean(document.querySelector('[data-hand]'))"), false, "chơi lại thì không làm mẫu nữa");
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

  test("giọng phát được; giọng bị kẹt thì trò vẫn chơi tiếp", async () => {
    const page = await enter();
    await page.evaluate("window.spoken = []; const { play } = HTMLMediaElement.prototype; HTMLMediaElement.prototype.play = function () { this.addEventListener('ended', () => spoken.push(this.duration)); return play.call(this); }");
    await page.tap("Thư viện");
    await page.waitFor("spoken.some((seconds) => seconds > 0.3)", "đọc xong một câu thật");
    await page.evaluate("HTMLMediaElement.prototype.play = () => new Promise(() => {})");
    await page.tap("Đếm cà rốt");
    await page.tap("Chơi");
    await page.tap("Củ cà rốt");
    await page.waitFor("[...document.querySelectorAll('button')].filter((b) => b.getAttribute('aria-label') === 'Củ cà rốt' && !b.disabled).length > 0", "lượt tiếp theo", 15000);
  });

  test("từ Thư viện: cùng trò, về Thư viện, dấu ấn vẫn có trong thế giới", async () => {
    const page = await enter({ width: 800, height: 1280 });
    await page.tap("Thư viện");
    await page.tap("Đếm cà rốt");
    await page.tap("Chơi");
    await playCarrots(page);
    await page.tap("Về thư viện");
    await page.appears("Đếm cà rốt");
    await page.tap("Về làng");
    await page.tap("Sang Vườn Cà Rốt");
    await page.waitFor("Boolean(document.querySelector('[data-mark=garden-basket-full]'))");
    assert.deepEqual(page.errors, []);
  });

  test("phụ huynh ẩn trò, khóa mức, xem hoạt động; nhắc nghỉ chỉ hiện sau khi xong việc", async () => {
    const page = await enter();
    await page.tap("Tạm dừng");
    await page.hold("Người lớn: giữ 3 giây", 3200);
    await page.tap("Cài đặt");
    await page.sees("Chưa có hoạt động nào.");
    const set = (label, selector, change) => page.evaluate(`(() => { const box = [...document.querySelectorAll('fieldset')].find((f) => f.textContent.includes(${JSON.stringify(label)})); const e = box.querySelector(${JSON.stringify(selector)}); ${change} })()`);
    await set("Ghép hình", "input", "e.click()");
    await set("Đếm cà rốt", "select", "Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(e, 'medium'); e.dispatchEvent(new Event('change', { bubbles: true }))");
    await page.tap("Về làng");
    await page.tap("Thư viện");
    await page.appears("Đếm cà rốt");
    assert.equal(await page.has("Ghép hình"), false);
    await page.tap("Đếm cà rốt");
    await page.tap("Chơi");
    await page.appears("Giỏ cà rốt"); // chỉ mức vừa mới có nút giỏ
    await page.tap("Về thư viện");
    await page.tap("Về làng");
    await page.tap("Tạm dừng");
    await page.hold("Người lớn: giữ 3 giây", 3200);
    await page.tap("Cài đặt");
    await page.sees("Mỗi vật một số đếm: đã thử");
    await page.tap("Về làng");

    await page.evaluate("window.realNow = Date.now; Date.now = () => window.realNow() + 16 * 60000");
    await page.tap("Chậu hoa");
    await page.sees("Bông hoa nở rồi!"); // đang chơi thì không cắt ngang
    await page.tap("Sang Vườn Cà Rốt");
    await page.sees("Mình nghỉ một chút nhé!");
    await page.tap("Chơi thêm");
    await page.appears("Bác Gấu");
    assert.deepEqual(page.errors, []);
  });

  test("thoát giữa chừng từ cả hai lối vào, kể cả bằng nút Back; chạm liên tục chỉ mở một phiên", async () => {
    const page = await enter();
    await page.tap("Thư viện");
    await page.tap("Đếm cà rốt");
    await page.evaluate(`(() => { const b = ${page.find("Chơi")}; b.click(); b.click(); b.click(); })()`);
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
