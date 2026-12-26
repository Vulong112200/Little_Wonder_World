import { useEffect, useState } from "react";
import { text } from "../content";
import { armBackButton, onBackButton } from "./backButton";
import { ErrorBoundary } from "./ErrorBoundary";
import { backTarget, type Screen } from "./navigation";

export function App() {
  const [screen, setScreen] = useState<Screen>("start");

  useEffect(
    () =>
      onBackButton(() => {
        const target = backTarget(screen);
        if (target) setScreen(target);
        return target !== null;
      }),
    [screen],
  );

  // Xuống nền khi đang chơi: quay lại thì thấy màn Tạm dừng.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden) setScreen((s) => (s === "world" ? "pause" : s));
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  const start = () => {
    armBackButton();
    setScreen("world");
  };

  // key: đổi màn hình thì bỏ trạng thái lỗi của màn cũ.
  return (
    <ErrorBoundary key={screen} onRetry={() => setScreen("world")}>
      {screen === "start" && (
        <main>
          <h1>{text["start.title"]}</h1>
          <button onClick={start}>{text["start.play"]}</button>
        </main>
      )}
      {screen === "world" && (
        <main>
          <button onClick={() => setScreen("pause")}>{text["world.pause"]}</button>
        </main>
      )}
      {screen === "pause" && (
        <main>
          <h1>{text["pause.title"]}</h1>
          <button onClick={() => setScreen("world")}>{text["pause.resume"]}</button>
        </main>
      )}
    </ErrorBoundary>
  );
}
