// Kiểm tra app thật trên tablet (docs/13 §5). Cần: npm run build:apk và npm run build:apk -- --debug,
// cài bản debug bằng adb install -r, tablet mở khóa.
//   node scripts/test-tablet.mjs
// Xóa tiến độ của BẢN DEBUG trên tablet lúc bắt đầu.
import { existsSync } from "node:fs";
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
  assert.deepEqual(await page.evaluate("performance.getEntriesByType('resource').map((e) => e.name).filter((name) => !name.startsWith(location.origin))"), []);
  check("mở app, không có quyền Internet, không gọi ra ngoài");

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

  // Tắt app ngay lúc đang ghi: mỗi lần đổi khu ghi một lần, giết ở các thời điểm lệch nhau quanh lúc ghi.
  const kept = (await page.readSave()).rewards;
  for (let i = 0; i < 6; i++) {
    const home = await page.has("Về sân nhà");
    await page.tap(home ? "Về sân nhà" : "Sang Vườn Cà Rốt");
    await page.appears(home ? "Sang Vườn Cà Rốt" : "Về sân nhà");
    await sleep(i * 6);
    stopApp();
    page = await openApp();
    await page.appears("Bắt đầu");
    assert.deepEqual((await page.readSave()).rewards, kept);
    await page.tap("Bắt đầu");
    await page.appears("Thư viện");
  }
  check("tắt app quanh lúc đang ghi 6 lần: tiến độ còn nguyên");

  const [releaseApk, debugApk] = ["", "-debug"].map((kind) => `build/apk/little-wonder-world${kind}.apk`);
  assert.ok(existsSync(releaseApk) && existsSync(debugApk), "cần build cả hai bản APK");
  const beforeUpdate = await page.readSave();
  await sleep(500);
  stopApp();
  adb("install", "-r", releaseApk);
  adb("shell", "am", "start", "-W", "-n", `${APP}/.MainActivity`);
  await sleep(2500);
  assert.ok(isInFront());
  stopApp();
  adb("install", "-r", debugApk); // bản phát hành không cho đọc save, nên cài lại bản debug để so
  page = await openApp();
  await page.appears("Bắt đầu");
  assert.ok(beforeUpdate.rewards.stickerIds.length > 0);
  assert.deepEqual(await page.readSave(), beforeUpdate);
  check("cài đè bản phát hành: mở được, tiến độ còn");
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
