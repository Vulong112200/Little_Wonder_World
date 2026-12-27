// Điều khiển Edge/Chrome headless qua DevTools Protocol, chỉ dùng API có sẵn của Node.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { preview } from "vite";

const BROWSER = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
].find((file) => file && existsSync(file));

export async function serve() {
  const server = await preview({ preview: { port: 0, host: "127.0.0.1" }, logLevel: "error" });
  return { url: server.resolvedUrls.local[0], close: () => server.close() };
}

export async function launch() {
  if (!BROWSER) throw new Error("Không tìm thấy Edge/Chrome. Đặt BROWSER_PATH.");
  const profile = mkdtempSync(path.join(tmpdir(), "lww-e2e-"));
  const child = spawn(BROWSER, [
    "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run",
    "--disable-extensions", "--mute-audio", "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  const endpoint = await new Promise((resolve, reject) => {
    let output = "";
    child.stderr.on("data", (chunk) => {
      output += chunk;
      const match = output.match(/DevTools listening on (\S+)/);
      if (match) resolve(match[1]);
    });
    child.on("exit", () => reject(new Error(output)));
  });

  const socket = new WebSocket(endpoint);
  await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
  let nextId = 0;
  const pending = new Map();
  const sinks = new Map();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    } else sinks.get(message.sessionId)?.(message);
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      pending.set(++nextId, { resolve, reject });
      socket.send(JSON.stringify({ id: nextId, method, params, sessionId }));
    });

  return {
    /**
     * Mỗi trang có storage riêng, nên các luồng chạy song song được.
     * Service worker tắt sẵn như trong APK: mỗi trang tải trước hàng trăm file giọng sẽ làm nghẽn các luồng khác.
     */
    async newPage({ width = 1280, height = 800, serviceWorker = false } = {}) {
      const { browserContextId } = await send("Target.createBrowserContext");
      const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId, width, height });
      const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
      const page = await createPage((method, params) => send(method, params, sessionId), (sink) => sinks.set(sessionId, sink), width, height);
      if (!serviceWorker) await page.send("Page.addScriptToEvaluateOnNewDocument", { source: "delete Navigator.prototype.serviceWorker" });
      return page;
    },
    async close() {
      const exited = new Promise((resolve) => child.once("exit", resolve));
      await send("Browser.close").catch(() => {});
      await exited;
      try {
        rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {
        // Windows đôi khi còn giữ file; thư mục tạm, để hệ thống dọn.
      }
    },
  };
}

/** Nối vào tab đang mở đúng `url` trong Chrome trên tablet, và chỉ điều khiển tab đó. */
export async function attach(endpoint, url) {
  let tab;
  for (let i = 0; i < 50 && !tab; i++) {
    const tabs = await fetch(`${endpoint}/json/list`).then((r) => r.json()).catch(() => []);
    tab = tabs.find((t) => t.url === url);
    if (!tab) await sleep(200);
  }
  if (!tab) throw new Error(`Không thấy tab ${url}`);
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
  let nextId = 0;
  let sink = () => {};
  const pending = new Map();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) return sink(message);
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      pending.set(++nextId, { resolve, reject });
      socket.send(JSON.stringify({ id: nextId, method, params }));
    });
  const page = await createPage(send, (next) => (sink = next));
  page.touch = true;
  page.closeTab = async () => {
    socket.close();
    await fetch(`${endpoint}/json/close/${tab.id}`);
  };
  return page;
}

async function createPage(send, listen, width, height) {
  const errors = [];
  listen(({ method, params }) => {
    if (method === "Runtime.exceptionThrown") errors.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text);
    if (method === "Runtime.consoleAPICalled" && params.type === "error") errors.push(params.args.map((a) => a.value ?? a.description).join(" "));
    if (method === "Log.entryAdded" && params.entry.level === "error") errors.push(`${params.entry.text} ${params.entry.url ?? ""}`);
  });
  await Promise.all(["Page", "Runtime", "Log", "Network"].map((domain) => send(`${domain}.enable`)));
  const resize = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  if (width) await resize(width, height);

  const page = {
    send, errors, resize, sleep,
    async evaluate(expression) {
      const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    },
    async waitFor(expression, what = expression, timeout = 15000) {
      const until = Date.now() + timeout;
      while (Date.now() < until) {
        // Trang đang chuyển thì evaluate có thể lỗi; thử lại.
        const value = await page.evaluate(expression).catch(() => null);
        if (value) return value;
        await sleep(40);
      }
      throw new Error(`Quá thời gian chờ: ${what}. Trên màn hình: ${await page.evaluate("document.body.innerText + ' | ' + document.body.innerHTML.slice(0, 600)").catch(() => "?")}`);
    },
    goto: (url) => send("Page.navigate", { url }),
    async reload() {
      await page.evaluate("window.beforeReload = true");
      await send("Page.reload");
      await page.waitFor("!window.beforeReload && document.readyState === 'complete'", "trang tải lại");
    },
    sees: (text) => page.waitFor(`document.body.innerText.includes(${JSON.stringify(text)})`, `chữ "${text}"`),
    find: (label) => `[...document.querySelectorAll('button')].find((b) => !b.disabled && !b.closest('[inert]') && [b.getAttribute('aria-label'), b.textContent.trim()].includes(${JSON.stringify(label)}))`,
    has: (label) => page.evaluate(`Boolean(${page.find(label)})`),
    appears: (label) => page.waitFor(`Boolean(${page.find(label)})`, `nút "${label}"`),
    /** Chạm thật vào giữa nút có nhãn này. */
    async tap(label) {
      const at = await page.waitFor(`(() => { const b = ${page.find(label)}; if (!b) return null; b.scrollIntoView({block:'nearest'}); const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`, `nút "${label}"`);
      await page.tapAt(at.x, at.y);
    },
    async tapScene(x, y) {
      const r = await page.evaluate("(() => { const r = document.querySelector('[data-testid=ground]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()");
      await page.tapAt(r.x + r.w * x, r.y + r.h * y);
    },
    /** Tâm của phần tử thứ `index` (quay vòng) khớp selector và còn chạm được; null nếu không có. */
    center: (selector, index = 0) => page.evaluate(`(() => { const all = [...document.querySelectorAll(${JSON.stringify(selector)})].filter((e) => !e.disabled); const e = all[${index} % (all.length || 1)]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`),
    async tapSelector(selector, index) {
      const at = await page.center(selector, index);
      if (at) await page.tapAt(at.x, at.y);
      return Boolean(at);
    },
    async drag(from, to) {
      await send("Input.dispatchMouseEvent", { type: "mousePressed", ...from, button: "left", clickCount: 1 });
      for (const t of [0.3, 0.7, 1]) {
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, button: "left", buttons: 1 });
        await sleep(30);
      }
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", ...to, button: "left", clickCount: 1 });
    },
    async tapAt(x, y, holdMs = 0) {
      if (page.touch) {
        await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
        await sleep(holdMs || 40);
        await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        return;
      }
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
      if (holdMs) await sleep(holdMs);
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
    },
    async hold(label, ms) {
      const at = await page.waitFor(`(() => { const r = ${page.find(label)}?.getBoundingClientRect(); return r && { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`, `nút "${label}"`);
      await page.tapAt(at.x, at.y, ms);
    },
    async screenshot(file) {
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(file, Buffer.from(data, "base64"));
    },
    /** Đọc hoặc ghi một ô save trong IndexedDB. */
    readSave: (slot = "current") => page.evaluate(idb("readonly", `s.get(${JSON.stringify(slot)})`)),
    writeSave: (slot, value) => page.evaluate(idb("readwrite", `s.put(${JSON.stringify(value)}, ${JSON.stringify(slot)})`)),
  };
  return page;
}

const idb = (mode, request) => `new Promise((resolve, reject) => {
  const open = indexedDB.open("little-wonder-world");
  open.onerror = () => reject(open.error);
  open.onsuccess = () => {
    const tx = open.result.transaction("save", ${JSON.stringify(mode)});
    const s = tx.objectStore("save");
    const r = ${request};
    tx.oncomplete = () => { open.result.close(); resolve(r.result ?? null); };
    tx.onabort = () => reject(tx.error);
  };
})`;
