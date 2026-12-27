import type { AreaDefinition } from "../../../contracts";

export const homeYard: AreaDefinition = {
  id: "home-yard",
  titleId: "area.home-yard",
  backgroundAssetId: "bg-home-yard",
  walkArea: [{ x: 120, y: 560 }, { x: 1480, y: 560 }, { x: 1540, y: 850 }, { x: 60, y: 850 }],
  spawn: { x: 800, y: 700 },
  objects: [
    {
      id: "yard-house-door", kind: "prop", labelId: "object.house-door", assetId: "house-door",
      position: { x: 800, y: 405 }, hitSize: { w: 150, h: 210 }, standAt: { x: 800, y: 575 },
      stickerId: "find-house-door",
      reactions: [
        { animation: "open", lineId: "say.house-door", sfxId: "door" },
        { animation: "open", lineId: "say.house-door-2", sfxId: "door" },
      ],
    },
    {
      id: "yard-sticker-cabinet", kind: "screen", screen: "stickers", labelId: "object.sticker-cabinet", assetId: "sticker-cabinet",
      position: { x: 575, y: 435 }, hitSize: { w: 140, h: 160 }, standAt: { x: 575, y: 580 },
    },
    {
      id: "yard-library-sign", kind: "screen", screen: "library", labelId: "object.library-sign", assetId: "library-sign",
      position: { x: 1030, y: 435 }, hitSize: { w: 150, h: 160 }, standAt: { x: 1030, y: 580 },
    },
    {
      id: "yard-puzzle-table", kind: "activity", gameId: "jigsaw-puzzle", labelId: "object.puzzle-table", assetId: "puzzle-table",
      invitationLineId: "invite.jigsaw-puzzle", completedFlag: "yard-picture-hung",
      position: { x: 330, y: 560 }, hitSize: { w: 230, h: 180 }, standAt: { x: 350, y: 720 },
    },
    {
      id: "npc-cat", kind: "npc", characterId: "npc-cat", labelId: "character.npc-cat", assetId: "cat",
      position: { x: 1260, y: 540 }, hitSize: { w: 160, h: 200 }, standAt: { x: 1130, y: 660 },
      activityObjectId: "yard-puzzle-table",
      lineIds: ["cat.hello", "cat.garden", "cat.puzzle", "cat.pond", "cat.village"],
      after: { flag: "yard-picture-hung", lineIds: ["cat.picture", "cat.garden", "cat.pond", "cat.village"] },
    },
    {
      id: "yard-flower-pot", kind: "prop", labelId: "object.flower-pot", assetId: "flower-pot",
      position: { x: 1190, y: 765 }, hitSize: { w: 150, h: 170 }, standAt: { x: 1050, y: 800 },
      stickerId: "find-flower",
      reactions: [
        { animation: "bloom", lineId: "say.flower-pot", sfxId: "sparkle" },
        { animation: "wobble", lineId: "say.flower-pot-2", sfxId: "leaf" },
        { animation: "bloom", lineId: "say.flower-pot-3", sfxId: "sparkle" },
      ],
    },
    {
      id: "exit-to-little-village", kind: "exit", toAreaId: "little-village", arriveAt: { x: 1330, y: 740 },
      labelId: "exit.little-village", assetId: "sign-little-village",
      position: { x: 100, y: 710 }, hitSize: { w: 160, h: 190 }, standAt: { x: 215, y: 760 },
    },
    {
      id: "exit-to-pond-forest", kind: "exit", toAreaId: "pond-forest", arriveAt: { x: 270, y: 760 },
      labelId: "exit.pond-forest", assetId: "sign-pond-forest",
      position: { x: 1500, y: 710 }, hitSize: { w: 160, h: 190 }, standAt: { x: 1385, y: 760 },
    },
    {
      id: "exit-to-carrot-garden", kind: "exit", toAreaId: "carrot-garden", arriveAt: { x: 270, y: 720 },
      labelId: "exit.carrot-garden", assetId: "sign-carrot-garden",
      position: { x: 600, y: 790 }, hitSize: { w: 160, h: 190 }, standAt: { x: 720, y: 820 },
    },
  ],
  hints: [
    { lineId: "cat.garden", targetObjectId: "exit-to-carrot-garden" },
    { lineId: "cat.puzzle", targetObjectId: "yard-puzzle-table" },
  ],
  marks: [
    { flag: "yard-picture-hung", assetId: "mark-picture", position: { x: 690, y: 330 }, size: { w: 76, h: 76 } },
    { flag: "jigsaw-puzzle-medium", assetId: "flower", position: { x: 1400, y: 600 }, size: { w: 80, h: 100 } },
    { flag: "jigsaw-puzzle-hard", assetId: "bird", position: { x: 620, y: 92 }, size: { w: 84, h: 84 } },
  ],
};
