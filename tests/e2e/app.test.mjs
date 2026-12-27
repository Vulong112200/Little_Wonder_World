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

async function open(options) {
  const page = await browser.newPage(options);
  await page.goto(server.url);
  await page.sees("Bắt đầu");
  return page;
}

async function openParent(page) {
  await page.tap("Tạm dừng");
  await page.hold("Người lớn: giữ 3 giây", 3200);
  await page.tap("Cài đặt");
  await page.sees("Cài đặt cho người lớn");
}

describe("nền tảng", { concurrency: true }, () => {
  test("cài đặt còn sau reload; reset xóa sạch; chạm nhầm không vào Parent Mode", async () => {
    const page = await open();
    await page.tap("Bắt đầu");
    await page.tap("Tạm dừng");
    await page.hold("Người lớn: giữ 3 giây", 300);
    assert.equal(await page.has("Cài đặt"), false);
    await page.tap("Chơi tiếp");
    await openParent(page);
    await page.evaluate(`(() => { const s = document.querySelector('select'); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, 'true'); s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.waitFor(`document.documentElement.dataset.motion === "reduced"`);
    await page.sleep(200);
    await page.reload();
    await page.sees("Bắt đầu");
    await page.waitFor(`document.documentElement.dataset.motion === "reduced"`);

    await page.tap("Bắt đầu");
    await openParent(page);
    await page.tap("Xóa toàn bộ tiến độ");
    await page.tap("Xóa hết");
    await page.sees("Bắt đầu");
    assert.equal(await page.readSave("current"), null);
    assert.equal(await page.readSave("backup"), null);
    assert.deepEqual(page.errors, []);
  });

  test("đi giữa bốn khu; đang đi mà đổi hướng thì chỉ vật sau được mở; không render theo frame", async () => {
    const page = await open();
    await page.tap("Bắt đầu");
    await page.sees("Chào con!");
    for (const exit of ["Sang Vườn Cà Rốt", "Sang Xóm Nhỏ", "Sang Bờ Ao"]) {
      await page.tap(exit);
      await page.tap("Về sân nhà");
      await page.appears(exit);
    }
    await page.sleep(300);

    // Đếm thay đổi DOM trên nhân vật giữa lúc đi: animation của trình duyệt không được gây thay đổi nào.
    await page.tap("Sang Xóm Nhỏ");
    await page.evaluate(`window.changes = 0; new MutationObserver((list) => (window.changes += list.length)).observe(document.querySelector('[data-testid=actor]'), { attributes: true, subtree: true })`);
    await page.sleep(400);
    assert.equal(await page.evaluate("window.changes"), 0);
    await page.tap("Chậu hoa");
    await page.sees("Bông hoa nở rồi!");
    assert.equal(await page.has("Sang Bờ Ao"), true, "không được sang Xóm Nhỏ");
    const save = await page.readSave();
    assert.deepEqual(save.world.discoveredObjectIds, ["yard-flower-pot"]);
    await page.tap("Chậu hoa");
    await page.sees("Bông hoa đung đưa trong gió."); // phản ứng thay phiên
    await page.tap("Tủ sticker");
    await page.waitFor("Boolean(document.querySelector('li[data-earned]'))", "tủ sticker mở"); // nhân vật phải đi tới tủ trước
    await page.tap("Chậu hoa"); // sticker vừa nhận: chạm để nghe tên
    await page.sees("Chậu hoa");
    assert.equal(save.world.visitedAreaIds.length, 4);
    assert.deepEqual(page.errors, []);
  });

  test("màn dọc: vùng chạm vẫn ít nhất 64 px", async () => {
    const page = await open({ width: 600, height: 960 });
    await page.tap("Bắt đầu");
    await page.appears("Chậu hoa");
    const smallest = await page.evaluate("Math.min(...[...document.querySelectorAll('button')].flatMap((b) => { const r = b.getBoundingClientRect(); return [r.width, r.height]; }))");
    assert.ok(smallest >= 63.9, `nhỏ nhất ${smallest}px`);
  });

  test("save hỏng vẫn vào được app", async () => {
    const page = await open();
    await page.writeSave("current", { hỏng: true });
    await page.reload();
    await page.tap("Bắt đầu");
    await page.appears("Tạm dừng");
    assert.deepEqual(page.errors, []);
  });
});

test("tắt server vẫn mở lại và chơi được từ cache; không gọi ra ngoài", async () => {
  const own = await serve();
  const page = await browser.newPage({ serviceWorker: true });
  await page.goto(own.url);
  await page.sees("Bắt đầu");
  await page.evaluate("navigator.serviceWorker.ready.then(() => true)");
  await own.close();
  await page.reload();
  await page.evaluate("window.heard = 0; const { play } = HTMLMediaElement.prototype; HTMLMediaElement.prototype.play = function () { this.addEventListener('ended', () => heard++); return play.call(this); }");
  await page.tap("Bắt đầu");
  await page.appears("Tạm dừng");
  await page.waitFor("heard > 0", "đọc xong một câu khi đã tắt server");
  const origins = await page.evaluate("[...new Set(performance.getEntriesByType('resource').map((e) => new URL(e.name).origin))]");
  assert.deepEqual(origins, [new URL(own.url).origin]);
  assert.deepEqual(page.errors, []);
});
