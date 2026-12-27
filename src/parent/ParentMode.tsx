import { useEffect, useState, type ReactNode } from "react";
import { skills, text, textOf } from "../content";
import { LEVELS, type AppSettings, type Level, type MiniGameInfo, type SaveData } from "../contracts";
import styles from "./Parent.module.css";

const BREAKS = [10, 15, 20, 30];

export interface DeviceStatus {
  saveMessage: string;
  persisted: boolean;
  offlineReady: boolean;
}

interface Props {
  save: SaveData;
  games: MiniGameInfo[];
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

function Settings({ save, games, getStatus, onSettings, onReset, onClose }: Props) {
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
        <label className={styles.field}>
          {text["parent.break"]}
          <select
            value={String(settings.breakReminderMinutes)}
            onChange={(event) => change({ breakReminderMinutes: JSON.parse(event.target.value) as number | null })}
          >
            {BREAKS.map((minutes) => (
              <option key={minutes} value={minutes}>{`${minutes} ${text["parent.break.minutes"]}`}</option>
            ))}
            <option value="null">{text["parent.break.off"]}</option>
          </select>
        </label>
      </Section>

      <Section title={text["parent.games"]}>
        <p>{text["parent.games.help"]}</p>
        {games.map(({ id, titleId }) => (
          <GameSettings key={id} id={id} title={textOf(titleId)} settings={settings} onChange={change} />
        ))}
      </Section>

      <Section title={text["parent.recent"]}>
        {save.recentSessions.length === 0 ? <p>{text["parent.recent.none"]}</p> : (
          <>
            <p>{text["parent.recent.note"]}</p>
            <ul>
              {save.recentSessions.map(({ sessionId, gameId, day, outcome }) => {
                const game = games.find(({ id }) => id === gameId);
                // Trò không còn trong content: bỏ qua, save vẫn giữ.
                return game && <li key={sessionId}>{`${formatDay(day)}: ${textOf(game.titleId)}, ${text[`parent.recent.${outcome}`]}`}</li>;
              })}
            </ul>
          </>
        )}
      </Section>

      <Section title={text["parent.skills"]}>
        <p>{text["parent.skills.note"]}</p>
        <ul>
          {skills.map(({ id, name, tip }) => {
            const status = save.learning[id];
            return status && (
              <li key={id}>
                <strong>{name}</strong>{`: ${text[`parent.skills.${status}`]}. `}
                <span className={styles.tip}>{`${text["parent.skills.tip"]} ${tip}`}</span>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title={text["parent.data"]}>
        <Reset onReset={onReset} />
        {/* Tải muộn nên để cuối: nằm trên thì đẩy nút xóa chạy chỗ đúng lúc đang chạm. */}
        <Status getStatus={getStatus} />
      </Section>
    </main>
  );
}

interface GameSettingsProps {
  id: string;
  title: string;
  settings: AppSettings;
  onChange: (part: Partial<AppSettings>) => void;
}

function GameSettings({ id, title, settings, onChange }: GameSettingsProps) {
  const { hiddenGameIds, lockedLevel } = settings;
  const lock = (value: string) => {
    const others = { ...lockedLevel };
    delete others[id];
    onChange({ lockedLevel: value === "auto" ? others : { ...others, [id]: value as Level } });
  };
  return (
    <fieldset className={styles.game}>
      <legend>{title}</legend>
      <label className={styles.field}>
        {text["parent.level"]}
        <select value={lockedLevel[id] ?? "auto"} onChange={(event) => lock(event.target.value)}>
          {(["auto", ...LEVELS] as const).map((level) => (
            <option key={level} value={level}>{text[`parent.level.${level}`]}</option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        {text["parent.show"]}
        <input
          type="checkbox"
          checked={!hiddenGameIds.includes(id)}
          onChange={(event) =>
            onChange({ hiddenGameIds: event.target.checked ? hiddenGameIds.filter((other) => other !== id) : [...hiddenGameIds, id] })}
        />
      </label>
    </fieldset>
  );
}

const formatDay = (day: string) => day.split("-").reverse().join("/");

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
      <li>{text["parent.credit"]}</li>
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
