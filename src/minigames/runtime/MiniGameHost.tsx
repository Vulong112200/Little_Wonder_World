import { Component, lazy, Suspense, useEffect, useImperativeHandle, useState, type ReactNode, type Ref } from "react";
import { text } from "../../content";
import type { AudioPort, Level, MiniGameDefinition, MiniGameResult } from "../../contracts";
import { Art, BigButton, Card, IconButton, ScreenFrame } from "../../ui";
import { createSession } from "./session";
import styles from "./MiniGameHost.module.css";

const SETTLE_MS = 700; // bé đang chạm dở khi màn kết thúc hiện ra: chưa nhận chạm để không lỡ bấm Chơi lại

export interface MiniGameHandle {
  /** Nút Back của máy: giống nút về. */
  exit: () => void;
}

interface Props {
  definition: MiniGameDefinition;
  level: Level;
  sessionId: string;
  /** Bé chưa chơi xong trò này lần nào: có hướng dẫn và làm mẫu. */
  firstTime: boolean;
  audio: AudioPort & { replay: () => void };
  /** Nhãn nút về do nơi mở quyết định; trò chơi không biết. */
  exitLabel: string;
  /** Hình các phần thưởng vừa nhận, hiện ở màn kết thúc. */
  rewardAssetIds: string[];
  onResult: (result: MiniGameResult) => void;
  onReplay: () => void;
  onExit: () => void;
  ref?: Ref<MiniGameHandle>;
}

/** Vòng đời và khung chung của mọi trò: chơi, tạm dừng, kết thúc, lỗi. Lời mời đã giới thiệu trò nên vào là chơi ngay. Đổi `sessionId` thì phải đổi `key`. */
export function MiniGameHost({ definition, level, sessionId, firstTime, audio, exitLabel, rewardAssetIds, onResult, onReplay, onExit, ref }: Props) {
  const [session] = useState(() => createSession(sessionId, definition.id, level));
  const [Game] = useState(() => lazy(definition.load));
  const [phase, setPhase] = useState<"playing" | "finished">("playing");
  const [paused, setPaused] = useState(false);
  const [settled, setSettled] = useState(false);
  // Giữ nguyên trong cả phiên, dù kết quả vừa được lưu.
  const [instructionLineId] = useState(firstTime ? definition.instructionLineId : null);

  const report = (result: MiniGameResult | null) => result && onResult(result);
  const exit = () => {
    report(session.exit());
    onExit();
  };
  useImperativeHandle(ref, () => ({ exit }));

  useEffect(() => {
    const onHide = () => document.hidden && setPaused(true);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  useEffect(() => {
    if (phase !== "finished") return;
    const timer = setTimeout(() => setSettled(true), SETTLE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const finish = () => {
    report(session.finish());
    setPhase("finished");
    audio.playSfx("sparkle");
    void audio.speak("game.finished");
  };

  if (phase === "finished") {
    return (
      <ScreenFrame>
        <Card>
          <h1>{text["game.finished"]}</h1>
          <div className={styles.rewards}>
            {(rewardAssetIds.length > 0 ? rewardAssetIds : [definition.thumbnailAssetId]).map((id) => <Art key={id} id={id} />)}
          </div>
          {rewardAssetIds.length > 0 && <p>{text["game.reward"]}</p>}
          <div className={styles.row} inert={!settled}>
            <BigButton icon="again" onClick={onReplay}>{text["game.again"]}</BigButton>
            <BigButton icon="back" secondary onClick={exit}>{exitLabel}</BigButton>
          </div>
        </Card>
      </ScreenFrame>
    );
  }

  const sorry = (
    <ScreenFrame>
      <Card>
        <h1>{text["game.sorry"]}</h1>
        <BigButton icon="back" secondary onClick={exit}>{exitLabel}</BigButton>
      </Card>
    </ScreenFrame>
  );

  return (
    <GameBoundary fallback={sorry}>
      <main className={styles.frame}>
        <span className={styles.scenery} aria-hidden="true"><Art id={definition.backgroundAssetId} /></span>
        <span className={styles.host} aria-hidden="true"><Art id={definition.hostAssetId} /></span>
        <header className={styles.bar}>
          <IconButton icon="back" label={exitLabel} onClick={exit} />
          <span className={styles.row}>
            <IconButton icon="replay" label={text["world.replay"]} onClick={audio.replay} />
            <IconButton icon="pause" label={text["world.pause"]} onClick={() => { audio.stopVoice(); setPaused(true); }} />
          </span>
        </header>
        <div className={styles.play} inert={paused}>
          <Suspense>
            <Game level={level} paused={paused} instructionLineId={instructionLineId} audio={audio}
              onRoundComplete={session.roundComplete} onFinish={finish} />
          </Suspense>
        </div>
        {paused && (
          <div className={styles.overlay}>
            <Card>
              <h1>{text["pause.title"]}</h1>
              <BigButton icon="play" onClick={() => setPaused(false)}>{text["pause.resume"]}</BigButton>
              <BigButton icon="back" secondary onClick={exit}>{exitLabel}</BigButton>
            </Card>
          </div>
        )}
      </main>
    </GameBoundary>
  );
}

/** Trò hỏng hoặc không nạp được: xin lỗi nhẹ nhàng, vẫn về được nơi gọi. */
class GameBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
