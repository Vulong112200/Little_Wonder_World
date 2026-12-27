// Service worker. scripts/pwa.js thay danh sách file và phiên bản lúc build.
// Không gọi skipWaiting(): bản mới tải ngầm và chỉ chạy ở lần mở sau (docs/05 §8).
const FILES = self.__FILES__;
const PREFIX = "lww-";
const CACHE = PREFIX + self.__VERSION__;

self.addEventListener("install", (event) => {
  // "reload": bỏ qua cache HTTP để không trộn code mới với file cũ. addAll lỗi một file là hủy cả bản mới.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: "reload" })))));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const key = request.mode === "navigate" ? "index.html" : request;
  event.respondWith(
    caches.open(CACHE).then((cache) => cache.match(key, { ignoreSearch: true, ignoreVary: true })).then((hit) => hit ?? fetch(request)),
  );
});
