// Đo cảnh Adventure trên tablet Android nối USB, theo docs/adr/0001. Chạy sau `npm run build`:
//   node scripts/measure-tablet.mjs         -> đo trong Chrome
//   node scripts/measure-tablet.mjs --app   -> đo trong app APK bản debug đã cài; cú chạm đi qua hệ thống Android
// Chỉ mở một tab Chrome mới và đóng nó khi xong; không đọc hay đụng tới tab khác.
import { execFileSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { attach, serve } from "../tests/e2e/browser.mjs";
import { APP, openApp, release, stopApp } from "./tablet.mjs";

const adb = (...args) => execFileSync("adb", args, { encoding: "utf8" });
const inApp = process.argv.includes("--app");
const server = inApp ? null : await serve();
const port = server && new URL(server.url).port;
let page;
try {
  if (inApp) {
    stopApp();
    page = await openApp();
  } else {
    adb("reverse", `tcp:${port}`, `tcp:${port}`);
    adb("forward", "tcp:9333", "localabstract:chrome_devtools_remote");
    adb("shell", "am", "start", "-a", "android.intent.action.VIEW", "-d", `http://localhost:${port}/`, "-p", "com.android.chrome");
    page = await attach("http://127.0.0.1:9333", `http://localhost:${port}/`);
  }
  const size = await page.evaluate("({ w: innerWidth, h: innerHeight, dpr: devicePixelRatio })");
  await page.tap("Bắt đầu");
  await page.appears("Thư viện");
  if (await page.has("Về sân nhà")) await page.tap("Về sân nhà"); // app mở lại ở khu bé chơi lần trước
  await page.appears("Chậu hoa");
  await page.evaluate(`(() => {
    window.frames = []; let last = 0;
    requestAnimationFrame(function tick(t) { if (last) frames.push(t - last); last = t; requestAnimationFrame(tick); });
    window.latency = [];
    new PerformanceObserver((l) => l.getEntries().forEach((e) => ['pointerdown', 'click'].includes(e.name) && latency.push({ tới: e.target?.getAttribute?.('aria-label') ?? e.target?.tagName, loại: e.name, tổng: e.duration, chờ: Math.round(e.processingStart - e.startTime), xửLý: Math.round(e.processingEnd - e.processingStart), vẽ: Math.round(e.startTime + e.duration - e.processingEnd) }))).observe({ type: 'event', durationThreshold: 16 });
    // Thêm vật cho đủ 15 và đủ 5 animation môi trường, bằng bản sao thật của các vật trong cảnh.
    window.fill = () => {
      const all = [...document.querySelectorAll('[aria-label]')].filter((b) => b.hasAttribute('style'));
      for (let i = all.length; i < 15; i++) {
        const copy = all[i % all.length].cloneNode(true);
        copy.style.left = 10 + i * 5 + '%'; copy.style.top = '25%'; copy.dataset.copy = ''; copy.setAttribute('aria-hidden', 'true'); copy.removeAttribute('aria-label');
        all[0].parentNode.append(copy);
      }
      const now = [...document.querySelectorAll('[data-inviting]')];
      [...document.querySelectorAll('[data-copy]:not([data-inviting])')].slice(0, Math.max(0, 5 - now.length)).forEach((b) => (b.dataset.inviting = 'true'));
      return document.querySelectorAll('[data-inviting]').length;
    };
  })()`);
  const sample = async (work) => {
    await page.evaluate("frames.length = 0");
    await work();
    const f = await page.evaluate("frames.slice()");
    const sorted = [...f].sort((a, b) => a - b);
    const total = f.reduce((a, b) => a + b, 0);
    return { giây: +(total / 1000).toFixed(1), fps: +((f.length * 1000) / total).toFixed(1), p95: +sorted[Math.floor(f.length * 0.95)].toFixed(1), "max": +sorted.at(-1).toFixed(1), "khung>50ms": f.filter((x) => x > 50).length };
  };

  const animations = await page.evaluate("fill()");
  await sleep(3000); // chèn vật hàng loạt làm khựng một lần, không phải lỗi của cảnh
  const idle = await sample(() => sleep(5000));
  const walking = await sample(async () => {
    // Chạm qua lại hai bên sân, luôn đổi đích trước khi tới nơi.
    for (let i = 0; i < 40; i++) {
      await page.tapScene(i % 2 ? 0.15 : 0.85, 0.8 + (i % 3) * 0.05);
      await sleep(900);
    }
  });
  const heap = async () => {
    await page.send("HeapProfiler.collectGarbage");
    const { nodes, jsEventListeners } = await page.send("Memory.getDOMCounters");
    return { MB: +(await page.evaluate("performance.memory.usedJSHeapSize / 1e6")).toFixed(1), nodes, jsEventListeners };
  };
  const before = await heap();
  const areas = ["Sang Vườn Cà Rốt", "Sang Xóm Nhỏ", "Sang Bờ Ao"];
  const changing = await sample(async () => {
    for (let i = 0; i < 10; i++) {
      await page.tap(areas[i % 3]);
      await page.appears("Về sân nhà");
      await page.tap("Về sân nhà");
      await page.appears(areas[i % 3]);
    }
  });
  // RAM của app cộng tiến trình vẽ riêng của WebView.
  const pss = (name) => +(adb("shell", `dumpsys meminfo ${name}`).match(/TOTAL PSS:\s+(\d+)/)?.[1] ?? NaN) / 1000;
  const renderer = inApp && adb("shell", "ps -A -o NAME | grep webview:sandboxed || true").trim().split(/\s+/);
  const ram = inApp ? { app: pss(APP), vẽ: renderer.map(pss) } : "chỉ đo được với --app";
  const latency = await page.evaluate("latency");
  console.log(JSON.stringify({
    size, animations, idle, walking, "20 lần đổi khu": changing, "bộ nhớ trước": before, "bộ nhớ sau": await heap(), "PSS (MB)": ram,
    "khung>50ms cả buổi": idle["khung>50ms"] + walking["khung>50ms"] + changing["khung>50ms"],
    "chạm -> vẽ (ms)": { lần: latency.length, giữa: latency.map((e) => e.tổng).sort((a, b) => a - b)[latency.length >> 1], "vượt 100": latency.filter((e) => e.tổng > 100).length, "chậm nhất": latency.sort((a, b) => b.tổng - a.tổng).slice(0, 8).map((e) => JSON.stringify(e)) }, lỗi: page.errors,
  }, null, 1));
} finally {
  if (inApp) {
    stopApp();
    release();
  } else {
    await page?.closeTab();
    adb("reverse", "--remove", `tcp:${port}`);
    adb("forward", "--remove", "tcp:9333");
    await server.close();
  }
}
