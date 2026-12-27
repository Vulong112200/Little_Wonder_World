// Điều khiển app Android bản debug trên tablet nối USB. Dùng chung cho test và đo.
import { execFileSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { attach } from "../tests/e2e/browser.mjs";

export const APP = "vn.littlewonderworld.app";
const PORT = 9334;
export const adb = (...args) => execFileSync("adb", args, { encoding: "utf8" });

export async function openApp() {
  adb("shell", "am", "start", "-W", "-n", `${APP}/.MainActivity`);
  let pid = "";
  for (let i = 0; i < 20 && !pid; i++) {
    pid = adb("shell", `pidof ${APP} || true`).trim();
    if (!pid) await sleep(200);
  }
  adb("forward", `tcp:${PORT}`, `localabstract:webview_devtools_remote_${pid}`);
  const page = await attach(`http://127.0.0.1:${PORT}`, "https://appassets.androidplatform.net/index.html");
  // Chạm qua hệ thống Android, như ngón tay thật. App toàn màn hình nên tọa độ chỉ cần nhân với dpr.
  const dpr = await page.evaluate("devicePixelRatio");
  page.tapAt = async (x, y, holdMs) => {
    const at = [x, y].map((v) => String(Math.round(v * dpr)));
    if (holdMs) adb("shell", "input", "swipe", ...at, ...at, String(holdMs));
    else adb("shell", "input", "tap", ...at);
  };
  return page;
}

export const stopApp = () => adb("shell", "am", "force-stop", APP);
export const release = () => adb("forward", "--remove", `tcp:${PORT}`);
export const key = (code) => adb("shell", "input", "keyevent", code);
export const isInFront = () => adb("shell", "dumpsys activity activities | grep -E 'mResumedActivity|topResumedActivity' || true").includes(APP);
