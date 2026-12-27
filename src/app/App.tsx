import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { enterWorld, Scene, settle, type WorldEffect, type WorldState } from "../adventure";
import { activityOf, getArea, stickerAsset, text, textOf } from "../content";
import type { LaunchSource, Level, MiniGameResult } from "../contracts";
import { pickLevel } from "../learning";
import { Library, StickerAlbum } from "../library";
import { findMiniGame, MiniGameHost, miniGames, type MiniGameHandle } from "../minigames/runtime";
import { HoldButton, ParentMode } from "../parent";
import { discoverObject, visitArea } from "../progress";
import { addSticker } from "../rewards";
import { Art, BigButton, Caption, Card, IconButton, ScreenFrame, useReducedMotion } from "../ui";
import { armBackButton, onBackButton } from "./backButton";
import { ErrorBoundary } from "./ErrorBoundary";
import { backTarget, callerOf, type Screen } from "./navigation";
import { askPersistence, audio, breakReminder, getDeviceStatus, saveStore } from "./services";
import { applyResult, localDay, newSessionId } from "./sessionHost";
import styles from "./App.module.css";

interface Session {
  id: string;
  level: Level;
  firstTime: boolean;
  rewardAssetIds: string[];
}

export function App() {
  const { save, status } = useSyncExternalStore(saveStore.subscribe, saveStore.getState, saveStore.getState);
  const caption = useSyncExternalStore(audio.subscribe, audio.getCaption, audio.getCaption);
  const reducedMotion = useReducedMotion(save.settings.reducedMotion);
  const [screen, setScreen] = useState<Screen>({ name: "start" });
  const [world, setWorld] = useState<WorldState>(() => enterWorld(getArea("")));
  const [firstTime, setFirstTime] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [lastGameId, setLastGameId] = useState<string | null>(null);
  const game = useRef<MiniGameHandle>(null);
  const { volume } = save.settings;
  const captionText = (caption ?? []).map(textOf).join(" ");

  useEffect(() => void saveStore.load(), []);
  useEffect(() => audio.setVolume(volume), [volume]);
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduced" : "full";
  }, [reducedMotion]);

  /** Đổi màn: im lặng, và nhân vật đứng ở đích nếu đang đi. */
  const go = useCallback((next: Screen) => {
    audio.stopVoice();
    setWorld(settle);
    setScreen(next);
  }, []);

  useEffect(
    () =>
      onBackButton(() => {
        const target = backTarget(screen);
        if (screen.name === "game") game.current?.exit(); // để phiên chơi báo kết quả "exited"
        else if (target) go(target);
        return target !== null;
      }),
    [screen, go],
  );

  // Xuống nền khi đang ở thế giới: quay lại thì thấy Tạm dừng. Mini-game tự tạm dừng.
  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) {
        audio.resume();
        breakReminder.show();
        return;
      }
      audio.suspend();
      breakReminder.hide();
      if (screen.name === "world") go({ name: "pause" });
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [screen, go]);

  const start = () => {
    armBackButton();
    audio.unlock();
    void askPersistence();
    breakReminder.restart();
    const first = save.world.visitedAreaIds.length === 0;
    const area = getArea(save.world.lastAreaId);
    setFirstTime(first);
    setWorld(enterWorld(area));
    saveStore.update((current) => visitArea(current, area.id));
    go({ name: "world" });
    audio.speak(first ? "intro.hello" : area.titleId);
  };

  /** Điểm dừng tự nhiên: vừa đổi khu hoặc vừa rời mini-game. */
  const offerBreak = () => {
    if (!breakReminder.isDue(save.settings.breakReminderMinutes)) return false;
    breakReminder.restart();
    go({ name: "break" });
    audio.speak("break.title");
    return true;
  };

  const onEffect = (effect: WorldEffect) => {
    switch (effect.type) {
      case "objectReacted": {
        const { objectId, reaction } = effect;
        if (reaction.sfxId) audio.playSfx(reaction.sfxId);
        if (reaction.lineId) audio.speak(reaction.lineId);
        const object = getArea(world.areaId).objects.find(({ id }) => id === objectId);
        saveStore.update((current) => {
          const found = discoverObject(current, objectId);
          return object?.kind === "prop" && object.stickerId ? addSticker(found, object.stickerId).save : found;
        });
        break;
      }
      case "npcSpoke":
        audio.speak(effect.lineId);
        break;
      case "areaEntered":
        setFirstTime(false);
        saveStore.update((current) => visitArea(current, effect.areaId));
        if (!offerBreak()) audio.speak(getArea(effect.areaId).titleId);
        break;
      case "activityOffered":
        invite(effect.gameId, { from: "adventure", objectId: effect.objectId });
        break;
      case "screenRequested":
        go({ name: effect.screen });
        audio.speak(`${effect.screen}.title`);
        break;
    }
  };

  const invite = (gameId: string, source: LaunchSource) => {
    if (!findMiniGame(gameId)) return;
    setLastGameId(gameId);
    go({ name: "invite", gameId, source });
    audio.speak(`invite.${gameId}`);
  };

  const launch = (gameId: string, source: LaunchSource) => {
    const current = saveStore.getState().save;
    setSession({ id: newSessionId(), level: pickLevel(current, gameId), firstTime: !current.games[gameId], rewardAssetIds: [] });
    audio.stopVoice(); // câu của lời mời; trò chơi đọc đề ngay khi hiện
    setScreen({ name: "game", gameId, source });
  };

  const onResult = (result: MiniGameResult) => {
    const skillIds = findMiniGame(result.gameId)?.skillIds[result.level] ?? [];
    let assets: string[] = [];
    saveStore.update((current) => {
      const { save: next, newStickerIds } = applyResult(current, result, skillIds, localDay());
      assets = newStickerIds.flatMap((id) => stickerAsset(id) ?? []);
      return next;
    });
    setSession((current) => current && { ...current, rewardAssetIds: assets });
  };

  const leaveGame = (gameId: string, source: LaunchSource) => {
    const completed = saveStore.getState().save.recentSessions.find(({ sessionId }) => sessionId === session?.id)?.outcome === "completed";
    setSession(null);
    if (source.from === "adventure" && offerBreak()) return;
    go(callerOf(source));
    if (source.from === "adventure") audio.speak((completed && activityOf(gameId)?.thanksLineId) || "world.after-exit");
  };

  const openParent = useCallback(() => setScreen({ name: "parent" }), []);
  const reset = () => void saveStore.reset().then(() => setScreen({ name: "start" }));
  const recover = () => {
    setWorld(enterWorld(getArea("")));
    setSession(null);
    setScreen({ name: "world" });
  };
  const toWorld = () => go({ name: "world" });

  // key: đổi màn hình thì bỏ trạng thái lỗi của màn cũ.
  return (
    <ErrorBoundary key={screen.name} onRetry={recover}>
      {screen.name === "start" && (
        <ScreenFrame>
          <Art id="rabbit" className={styles.hero} />
          <h1>{text["start.title"]}</h1>
          {status !== "loading" && <BigButton icon="play" onClick={start}>{text["start.play"]}</BigButton>}
        </ScreenFrame>
      )}

      {screen.name === "world" && (
        <main className={styles.world}>
          <Scene
            key={world.areaId}
            area={getArea(world.areaId)}
            world={world}
            flags={[...save.world.flags, ...save.rewards.stickerIds]}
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
            <IconButton icon="library" label={text["world.library"]} onClick={() => { go({ name: "library" }); audio.speak("library.title"); }} />
            <IconButton icon="pause" label={text["world.pause"]} onClick={() => go({ name: "pause" })} />
          </div>
        </main>
      )}

      {screen.name === "invite" && (
        <ScreenFrame>
          <Card>
            <div className={styles.invite}>
              <Art id={findMiniGame(screen.gameId)!.thumbnailAssetId} className={styles.hero} />
              <div className={styles.inviteText}>
                <h1>{textOf(findMiniGame(screen.gameId)!.titleId)}</h1>
                <BigButton icon="play" onClick={() => launch(screen.gameId, screen.source)}>{text["invite.play"]}</BigButton>
                <div className={styles.row}>
                  <IconButton icon="replay" label={text["world.replay"]} onClick={audio.replay} />
                  <BigButton icon="back" secondary onClick={() => go(callerOf(screen.source))}>{text["invite.later"]}</BigButton>
                </div>
              </div>
            </div>
          </Card>
        </ScreenFrame>
      )}

      {screen.name === "game" && session && (
        <MiniGameHost
          key={session.id}
          ref={game}
          definition={findMiniGame(screen.gameId)!}
          level={session.level}
          sessionId={session.id}
          firstTime={session.firstTime}
          audio={audio}
          exitLabel={text[screen.source.from === "library" ? "library.back" : "world.home"]}
          rewardAssetIds={session.rewardAssetIds}
          onResult={onResult}
          onReplay={() => launch(screen.gameId, screen.source)}
          onExit={() => leaveGame(screen.gameId, screen.source)}
        />
      )}

      {screen.name === "library" && (
        <Library
          games={miniGames.filter(({ id }) => !save.settings.hiddenGameIds.includes(id))}
          stickerIds={save.rewards.stickerIds}
          lastGameId={lastGameId}
          onOpen={(gameId) => invite(gameId, { from: "library" })}
          onClose={toWorld}
        />
      )}

      {screen.name === "stickers" && <StickerAlbum stickerIds={save.rewards.stickerIds} onSpeak={audio.speak} onClose={toWorld} />}

      {screen.name === "break" && (
        <ScreenFrame>
          <Card>
            <Art id="rabbit" className={styles.sleepy} />
            <h1>{text["break.title"]}</h1>
            <BigButton icon="moon" onClick={() => go({ name: "start" })}>{text["break.rest"]}</BigButton>
            <BigButton icon="play" secondary onClick={toWorld}>{text["break.more"]}</BigButton>
          </Card>
        </ScreenFrame>
      )}

      {screen.name === "pause" && (
        <ScreenFrame>
          <Card>
            <h1>{text["pause.title"]}</h1>
            <BigButton icon="play" onClick={toWorld}>{text["pause.resume"]}</BigButton>
            <HoldButton label={text["pause.parent"]} onHold={openParent} />
          </Card>
        </ScreenFrame>
      )}

      {screen.name === "parent" && (
        <ParentMode
          save={save}
          games={miniGames}
          getStatus={getDeviceStatus}
          onSettings={(settings) => saveStore.update((current) => ({ ...current, settings }))}
          onReset={reset}
          onClose={toWorld}
        />
      )}

      {screen.name !== "world" && captionText && <Caption>{captionText}</Caption>}
    </ErrorBoundary>
  );
}
