import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { enterWorld, Scene, settle, type WorldEffect, type WorldState } from "../adventure";
import { getArea, text, textOf } from "../content";
import { HoldButton, ParentMode } from "../parent";
import { discoverObject, visitArea } from "../progress";
import { BigButton, Caption, Card, IconButton, ScreenFrame, useReducedMotion } from "../ui";
import { armBackButton, onBackButton } from "./backButton";
import { ErrorBoundary } from "./ErrorBoundary";
import { backTarget, type Screen } from "./navigation";
import { askPersistence, audio, getDeviceStatus, saveStore } from "./services";
import styles from "./App.module.css";

export function App() {
  const { save, status } = useSyncExternalStore(saveStore.subscribe, saveStore.getState, saveStore.getState);
  const caption = useSyncExternalStore(audio.subscribe, audio.getCaption, audio.getCaption);
  const reducedMotion = useReducedMotion(save.settings.reducedMotion);
  const [screen, setScreen] = useState<Screen>("start");
  const [world, setWorld] = useState<WorldState>(() => enterWorld(getArea("")));
  const [firstTime, setFirstTime] = useState(false);
  const { volume } = save.settings;
  const captionText = (caption ?? []).map(textOf).join(" ");

  useEffect(() => void saveStore.load(), []);
  useEffect(() => audio.setVolume(volume), [volume]);
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduced" : "full";
  }, [reducedMotion]);

  /** Rời thế giới sang màn khác: nhân vật đứng ở đích, im lặng. */
  const leaveWorld = useCallback((next: Screen) => {
    audio.stopVoice();
    setWorld(settle);
    setScreen(next);
  }, []);

  useEffect(
    () =>
      onBackButton(() => {
        const target = backTarget(screen);
        if (target) leaveWorld(target);
        return target !== null;
      }),
    [screen, leaveWorld],
  );

  // Xuống nền khi đang chơi: quay lại thì thấy màn Tạm dừng.
  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) return audio.resume();
      audio.suspend();
      if (screen === "world") leaveWorld("pause");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [screen, leaveWorld]);

  const start = () => {
    armBackButton();
    audio.unlock();
    void askPersistence();
    const first = save.world.visitedAreaIds.length === 0;
    const area = getArea(save.world.lastAreaId);
    setFirstTime(first);
    setWorld(enterWorld(area));
    saveStore.update((current) => visitArea(current, area.id));
    setScreen("world");
    audio.speak(first ? "intro.hello" : area.titleId);
  };

  const onEffect = (effect: WorldEffect) => {
    switch (effect.type) {
      case "objectReacted":
        if (effect.reaction.sfxId) audio.playSfx(effect.reaction.sfxId);
        if (effect.reaction.lineId) audio.speak(effect.reaction.lineId);
        saveStore.update((current) => discoverObject(current, effect.objectId));
        break;
      case "npcSpoke":
        audio.speak(effect.lineId);
        break;
      case "areaEntered":
        setFirstTime(false);
        saveStore.update((current) => visitArea(current, effect.areaId));
        audio.speak(getArea(effect.areaId).titleId);
        break;
      case "activityOffered":
      case "screenRequested":
        break; // P3
    }
  };

  const openParent = useCallback(() => setScreen("parent"), []);
  const reset = () => void saveStore.reset().then(() => setScreen("start"));

  // key: đổi màn hình thì bỏ trạng thái lỗi của màn cũ.
  return (
    <ErrorBoundary key={screen} onRetry={() => { setWorld(enterWorld(getArea(""))); setScreen("world"); }}>
      {screen === "start" && (
        <ScreenFrame>
          <h1>{text["start.title"]}</h1>
          {status !== "loading" && <BigButton onClick={start}>{text["start.play"]}</BigButton>}
        </ScreenFrame>
      )}
      {screen === "world" && (
        <main className={styles.world}>
          <Scene
            key={world.areaId}
            area={getArea(world.areaId)}
            world={world}
            flags={save.world.flags}
            visitedAreaIds={save.world.visitedAreaIds}
            discoveredObjectIds={save.world.discoveredObjectIds}
            reducedMotion={reducedMotion}
            firstTime={firstTime}
            onWorld={setWorld}
            onEffect={onEffect}
            caption={captionText}
            onSpeak={audio.speak}
          />
          <div className={styles.left}>
            <IconButton icon="replay" label={text["world.replay"]} onClick={audio.replay} />
          </div>
          <div className={styles.right}>
            <IconButton icon="pause" label={text["world.pause"]} onClick={() => leaveWorld("pause")} />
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
      {screen !== "world" && captionText && <Caption>{captionText}</Caption>}
    </ErrorBoundary>
  );
}
