import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { isPackaged } from "./app/services";
import { ErrorBoundary } from "./app/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Lớp cuối cùng: lỗi lọt qua App cũng không để bé thấy màn hình trắng. */}
    <ErrorBoundary onRetry={() => location.reload()}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

// Đăng ký lỗi (không có HTTPS chẳng hạn) thì vẫn chơi được, chỉ là không offline.
if (import.meta.env.PROD && !isPackaged() && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch((error: unknown) => console.warn(error));
}
