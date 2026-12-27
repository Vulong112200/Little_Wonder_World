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
  const page = await browser.newPage();
  await page.goto(own.url);
  await page.sees("Bắt đầu");
  await page.evaluate("navigator.serviceWorker.ready.then(() => true)");
  await own.close();
  await page.reload();
  await page.tap("Bắt đầu");
  await page.appears("Tạm dừng");
  const origins = await page.evaluate("[...new Set(performance.getEntriesByType('resource').map((e) => new URL(e.name).origin))]");
  assert.deepEqual(origins, [new URL(own.url).origin]);
  assert.deepEqual(page.errors, []);
});
