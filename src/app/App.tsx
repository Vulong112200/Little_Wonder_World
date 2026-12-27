import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { text } from "../content";
import { BigButton, Card, IconButton, ScreenFrame } from "../ui";
import { HoldButton, ParentMode } from "../parent";
import { armBackButton, onBackButton } from "./backButton";
import { ErrorBoundary } from "./ErrorBoundary";
import { backTarget, type Screen } from "./navigation";
import { askPersistence, audio, getDeviceStatus, saveStore } from "./services";
import styles from "./App.module.css";

export function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const { save, status } = useSyncExternalStore(saveStore.subscribe, saveStore.getState, saveStore.getState);
  const { volume, reducedMotion } = save.settings;

  useEffect(() => void saveStore.load(), []);
  useEffect(() => audio.setVolume(volume), [volume]);
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion === null ? "system" : reducedMotion ? "reduced" : "full";
  }, [reducedMotion]);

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
      if (!document.hidden) return audio.resume();
      audio.suspend();
      setScreen((s) => (s === "world" ? "pause" : s));
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  const start = () => {
    armBackButton();
    audio.unlock();
    void askPersistence();
    setScreen("world");
  };

  const openParent = useCallback(() => setScreen("parent"), []);
  const reset = () => void saveStore.reset().then(() => setScreen("start"));

  // key: đổi màn hình thì bỏ trạng thái lỗi của màn cũ.
  return (
    <ErrorBoundary key={screen} onRetry={() => setScreen("world")}>
      {screen === "start" && (
        <ScreenFrame>
          <h1>{text["start.title"]}</h1>
          {status !== "loading" && <BigButton onClick={start}>{text["start.play"]}</BigButton>}
        </ScreenFrame>
      )}
      {screen === "world" && (
        <main className={styles.world}>
          {/* Đất tạm để thấy khung; P2-05 thay bằng cảnh thật. */}
          <svg className={styles.scene} viewBox="0 0 1600 900" aria-hidden="true">
            <rect width="1600" height="900" fill="#cfe8c4" />
          </svg>
          <div className={styles.pause}>
            <IconButton icon="pause" label={text["world.pause"]} onClick={() => setScreen("pause")} />
          </div>
        </main>
      )}
      {screen === "pause" && (
        <ScreenFrame>
          <Card>
            <h1>{text["pause.title"]}</h1>
            <BigButton onClick={() => setScreen("world")}>{text["pause.resume"]}</BigButton>
            <HoldButton label={text["pause.parent"]} onHold={openParent} />
          </Card>
        </ScreenFrame>
      )}
      {screen === "parent" && (
        <ParentMode
          save={save}
          getStatus={getDeviceStatus}
          onSettings={(settings) => saveStore.update((current) => ({ ...current, settings }))}
          onReset={reset}
          onClose={() => setScreen("world")}
        />
      )}
    </ErrorBoundary>
  );
}
