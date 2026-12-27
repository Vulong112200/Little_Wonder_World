import type { SfxId } from "./audio";

/** Tọa độ thế giới, khung 1600 x 900. */
export interface Point {
  x: number;
  y: number;
}

export type ReactionAnimation = "bounce" | "bloom" | "wobble" | "fly" | "jump" | "peek" | "pour" | "open";

export interface Reaction {
  animation: ReactionAnimation;
  lineId?: string;
  sfxId?: SfxId;
}

interface WorldObjectBase {
  id: string;
  labelId: string;
  assetId: string;
  /** Tâm vùng chạm. */
  position: Point;
  hitSize: { w: number; h: number };
  /** Chỗ nhân vật đứng khi tương tác. */
  standAt: Point;
}

export type WorldObject = WorldObjectBase &
  (
    | { kind: "prop"; reactions: Reaction[]; stickerId?: string }
    | {
        kind: "npc";
        characterId: string;
        lineIds: string[];
        activityObjectId?: string;
        /** Thay `lineIds` khi flag đã bật. */
        after?: { flag: string; lineIds: string[] };
      }
    | { kind: "activity"; gameId: string; invitationLineId: string; completedFlag: string }
    | { kind: "exit"; toAreaId: string; arriveAt: Point }
    | { kind: "screen"; screen: "library" | "stickers" }
  );

export interface AreaDefinition {
  id: string;
  titleId: string;
  backgroundAssetId: string;
  /** Đa giác lồi. */
  walkArea: Point[];
  spawn: Point;
  objects: WorldObject[];
  hints: { lineId: string; targetObjectId: string }[];
  /** Dấu ấn: hình chỉ hiện khi flag đã bật hoặc đã có sticker cùng ID, không chạm được. */
  marks: { flag: string; assetId: string; position: Point; size: { w: number; h: number } }[];
}

export interface CharacterDefinition {
  id: string;
  nameId: string;
  assetId: string;
}
