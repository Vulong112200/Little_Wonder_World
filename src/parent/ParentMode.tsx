import { useEffect, useState, type ReactNode } from "react";
import { text } from "../content";
import type { AppSettings, SaveData } from "../contracts";
import styles from "./Parent.module.css";

export interface DeviceStatus {
  saveMessage: string;
  persisted: boolean;
  offlineReady: boolean;
}

interface Props {
  save: SaveData;
  getStatus: () => Promise<DeviceStatus>;
  onSettings: (settings: AppSettings) => void;
  onReset: () => void;
  onClose: () => void;
}

export function ParentMode(props: Props) {
  const [entered, setEntered] = useState(false);
  if (entered) return <Settings {...props} />;
  return (
    <main className={styles.page}>
      <h1>{text["parent.gate.title"]}</h1>
      <p>{text["parent.gate.ask"]}</p>
      <div className={styles.row}>
        <button type="button" onClick={props.onClose}>{text["parent.gate.wrong1"]}</button>
        <button type="button" onClick={() => setEntered(true)}>{text["parent.gate.enter"]}</button>
        <button type="button" onClick={props.onClose}>{text["parent.gate.wrong2"]}</button>
      </div>
    </main>
  );
}

function Settings({ save, getStatus, onSettings, onReset, onClose }: Props) {
  const { settings } = save;
  const change = (part: Partial<AppSettings>) => onSettings({ ...settings, ...part });

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>{text["parent.title"]}</h1>
        <button type="button" onClick={onClose}>{text["parent.close"]}</button>
      </header>

      <Section title={text["parent.sound"]}>
        {(["voice", "music", "sfx"] as const).map((key) => (
          <label key={key} className={styles.field}>
            {text[`parent.${key}`]}
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.volume[key]}
              onChange={(event) => change({ volume: { ...settings.volume, [key]: Number(event.target.value) } })}
            />
          </label>
        ))}
        <label className={styles.field}>
          {text["parent.motion"]}
          <select
            value={String(settings.reducedMotion)}
            onChange={(event) => change({ reducedMotion: JSON.parse(event.target.value) as boolean | null })}
          >
            <option value="null">{text["parent.motion.system"]}</option>
            <option value="true">{text["parent.motion.on"]}</option>
            <option value="false">{text["parent.motion.off"]}</option>
          </select>
        </label>
      </Section>

      <Section title={text["parent.data"]}>
        <Reset onReset={onReset} />
        {/* Tải muộn nên để cuối: nằm trên thì đẩy nút xóa chạy chỗ đúng lúc đang chạm. */}
        <Status getStatus={getStatus} />
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Status({ getStatus }: { getStatus: Props["getStatus"] }) {
  const [status, setStatus] = useState<DeviceStatus | null>(null);
  useEffect(() => {
    let active = true;
    void getStatus().then((next) => active && setStatus(next));
    return () => {
      active = false;
    };
  }, [getStatus]);
  if (!status) return null;
  return (
    <ul>
      <li>{status.saveMessage}</li>
      <li>{text[status.persisted ? "parent.persisted.yes" : "parent.persisted.no"]}</li>
      <li>{text[status.offlineReady ? "parent.offline.yes" : "parent.offline.no"]}</li>
    </ul>
  );
}

function Reset({ onReset }: { onReset: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return <button type="button" onClick={() => setAsking(true)}>{text["parent.reset"]}</button>;
  }
  return (
    <div role="group" aria-label={text["parent.reset"]}>
      <p>{text["parent.reset.ask"]}</p>
      <div className={styles.row}>
        <button type="button" onClick={() => setAsking(false)}>{text["parent.reset.no"]}</button>
        <button type="button" className={styles.danger} onClick={onReset}>{text["parent.reset.yes"]}</button>
      </div>
    </div>
  );
}
