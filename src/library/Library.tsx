import { useEffect, useRef } from "react";
import { stickerIdFor, stickers, text, textOf } from "../content";
import { LEVELS, type MiniGameDefinition, type SkillArea } from "../contracts";
import { Art, IconButton } from "../ui";
import styles from "./Library.module.css";

const GROUPS: SkillArea[] = ["vietnamese", "math", "logic", "discovery", "english", "creativity"];

interface LibraryProps {
  games: MiniGameDefinition[];
  stickerIds: readonly string[];
  /** Trò vừa mở, để quay về đúng chỗ đang xem. */
  lastGameId: string | null;
  onOpen: (gameId: string) => void;
  onClose: () => void;
}

export function Library({ games, stickerIds, lastGameId, onOpen, onClose }: LibraryProps) {
  const last = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // Ngoặc nhọn là cần thiết: Chrome mới trả về Promise, React sẽ coi giá trị trả về là hàm dọn dẹp.
    void last.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <IconButton icon="back" label={text["world.home"]} onClick={onClose} />
        <h1>{text["library.title"]}</h1>
      </header>
      <div className={styles.groups}>
        {GROUPS.map((group) => {
          const inGroup = games.filter(({ skillArea }) => skillArea === group);
          if (inGroup.length === 0) return null;
          return (
            <section key={group}>
              <h2>{text[`library.${group}`]}</h2>
              {inGroup.map((game) => (
                <button key={game.id} ref={game.id === lastGameId ? last : undefined} type="button" className={styles.card}
                  aria-label={textOf(game.titleId)} onClick={() => onOpen(game.id)}>
                  <Art id={game.thumbnailAssetId} />
                  <span>{textOf(game.titleId)}</span>
                  <span className={styles.earned}>
                    {LEVELS.map((level) => stickerIdFor(game.id, level)).filter((id) => stickerIds.includes(id))
                      .map((id) => <Art key={id} id={stickers.find((s) => s.id === id)!.assetId} />)}
                  </span>
                </button>
              ))}
            </section>
          );
        })}
      </div>
    </main>
  );
}

interface AlbumProps {
  stickerIds: readonly string[];
  onSpeak: (lineId: string) => void;
  onClose: () => void;
}

/** Bộ sưu tập: chạm sticker để nghe tên. Ô trống chỉ là chỗ dán, không đếm số còn thiếu. */
export function StickerAlbum({ stickerIds, onSpeak, onClose }: AlbumProps) {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <IconButton icon="back" label={text["world.home"]} onClick={onClose} />
        <h1>{text["stickers.title"]}</h1>
      </header>
      <ul className={styles.album}>
        {stickers.map(({ id, assetId, titleId }) => {
          const earned = stickerIds.includes(id);
          return earned ? (
            <li key={id} data-earned>
              <button type="button" aria-label={textOf(titleId)} onClick={() => onSpeak(titleId)}><Art id={assetId} /></button>
            </li>
          ) : <li key={id} role="img" aria-label={text["stickers.hidden"]} />;
        })}
      </ul>
    </main>
  );
}
