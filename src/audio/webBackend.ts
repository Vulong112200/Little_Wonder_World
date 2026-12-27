import type { AudioBackend } from "./player";
import { playSynthSfx, startMusic } from "./synth";

/** Không đụng tới trình duyệt cho tới khi unlock(), vì trình duyệt chặn âm thanh trước cú chạm đầu. */
export function createWebBackend(): AudioBackend {
  let context: AudioContext | null = null;
  let music: GainNode | null = null;
  let musicVolume = 0;

  return {
    unlock() {
      try {
        if (!context) {
          context = new AudioContext();
          music = startMusic(context);
          music.gain.value = musicVolume;
        }
        void context.resume();
      } catch {
        // Máy không có Web Audio: chơi tiếp không có SFX.
      }
    },
    playVoice(path, volume, onDone) {
      const element = new Audio(new URL(path, document.baseURI).href);
      element.volume = volume;
      let active = true;
      const done = () => {
        if (!active) return;
        active = false;
        onDone();
      };
      element.onended = element.onerror = done;
      element.play().catch(done);
      return () => {
        active = false;
        element.pause();
      };
    },
    playSfx(id, volume) {
      if (context?.state === "running") playSynthSfx(context, id, volume);
    },
    setMusicVolume(volume) {
      musicVolume = volume;
      if (context && music) music.gain.setTargetAtTime(volume, context.currentTime, 0.2);
    },
    setSuspended(suspended) {
      void (suspended ? context?.suspend() : context?.resume());
    },
  };
}
