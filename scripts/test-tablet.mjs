// Kiểm tra app thật trên tablet (docs/13 §5). Cần: npm run build:apk -- --debug, adb install, tablet mở khóa.
//   node scripts/test-tablet.mjs
// Xóa tiến độ của BẢN DEBUG trên tablet lúc bắt đầu.
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";
import { adb, APP, isInFront, key, openApp, release, stopApp } from "./tablet.mjs";

const check = (name) => console.log(`✔ ${name}`);
stopApp();
adb("shell", "pm", "clear", APP);
try {
  let page = await openApp();
  await page.tap("Bắt đầu");
  await page.sees("Chào con!");
  assert.equal(await page.evaluate("fetch('https://example.com/').then(() => true, () => false)"), false);
  assert.ok(!adb("shell", "dumpsys", "package", APP).includes("android.permission.INTERNET"));
  check("mở app, không có quyền Internet");

  await page.tap("Chậu hoa");
  await page.sees("Bông hoa nở rồi!");
  key("4");
  await page.sees("Chơi tiếp");
  await page.tap("Chơi tiếp");
  check("nút Back ở thế giới mở Tạm dừng, không thoát");

  await page.tap("Sang Vườn Cà Rốt");
  await page.tap("Luống cà rốt");
  await page.tap("Chơi");
  await page.tap("Chơi");
  await page.tap("Củ cà rốt");
  key("3");
  await sleep(1200);
  assert.equal(isInFront(), false);
  page = await openApp();
  await page.sees("Tạm dừng");
  await page.tap("Chơi tiếp");
  check("xuống nền giữa mini-game rồi quay lại: thấy Tạm dừng, chơi tiếp được");

  for (let i = 0; i < 5; i++) await page.tap("Củ cà rốt");
  await page.sees("Hoan hô!");
  await page.tap("Về làng");
  await page.waitFor("Boolean(document.querySelector('[data-mark=garden-basket-full]'))");
  check("chơi hết một trò bằng cảm ứng, thế giới có dấu ấn");

  const before = await page.readSave();
  await sleep(500);
  stopApp();
  page = await openApp();
  await page.appears("Bắt đầu");
  assert.deepEqual((await page.readSave()).rewards, before.rewards);
  await page.tap("Bắt đầu");
  await page.waitFor("Boolean(document.querySelector('[data-mark=garden-basket-full]'))");
  check("tắt hẳn rồi mở lại: về đúng khu, tiến độ còn");

  // Lưu hỏng: ghi đè current bằng rác rồi mở lại.
  await page.writeSave("current", { hỏng: true });
  stopApp();
  page = await openApp();
  await page.tap("Bắt đầu");
  await page.appears("Thư viện");
  await sleep(300);
  assert.ok((await page.readSave()).rewards.stickerIds.length > 0);
  check("bản lưu hỏng: phục hồi từ bản dự phòng");

  assert.deepEqual(page.errors, []);
  stopApp();
  page = await openApp();
  await page.appears("Bắt đầu");
  key("4");
  await sleep(800);
  assert.equal(isInFront(), false);
  check("nút Back ở màn Bắt đầu thoát app");
} finally {
  release();
}
