import type { AreaDefinition } from "../../../contracts";

export const carrotGarden: AreaDefinition = {
  id: "carrot-garden",
  titleId: "area.carrot-garden",
  backgroundAssetId: "bg-carrot-garden",
  walkArea: [{ x: 100, y: 540 }, { x: 1500, y: 540 }, { x: 1540, y: 850 }, { x: 60, y: 850 }],
  spawn: { x: 270, y: 720 },
  objects: [
    {
      id: "garden-carrot-patch", kind: "activity", gameId: "count-carrots", labelId: "object.carrot-patch", assetId: "carrot-patch",
      invitationLineId: "invite.count-carrots", completedFlag: "garden-basket-full",
      position: { x: 930, y: 610 }, hitSize: { w: 340, h: 190 }, standAt: { x: 700, y: 730 },
    },
    {
      id: "npc-bear", kind: "npc", characterId: "npc-bear", labelId: "character.npc-bear", assetId: "bear",
      position: { x: 1290, y: 540 }, hitSize: { w: 190, h: 240 }, standAt: { x: 1140, y: 760 },
      activityObjectId: "garden-carrot-patch",
      lineIds: ["bear.hello", "bear.carrots", "bear.count"],
      after: { flag: "garden-basket-full", lineIds: ["bear.thanks", "bear.carrots", "bear.again"] },
    },
    {
      id: "garden-watering-can", kind: "prop", labelId: "object.watering-can", assetId: "watering-can",
      position: { x: 430, y: 580 }, hitSize: { w: 170, h: 170 }, standAt: { x: 480, y: 720 },
      stickerId: "find-watering-can",
      reactions: [
        { animation: "pour", lineId: "say.watering-can", sfxId: "water" },
        { animation: "pour", lineId: "say.watering-can-2", sfxId: "water" },
      ],
    },
    {
      id: "garden-butterfly", kind: "prop", labelId: "object.butterfly", assetId: "butterfly",
      position: { x: 640, y: 390 }, hitSize: { w: 150, h: 150 }, standAt: { x: 640, y: 570 },
      stickerId: "find-butterfly",
      reactions: [
        { animation: "fly", lineId: "say.butterfly", sfxId: "sparkle" },
        { animation: "fly", lineId: "say.butterfly-2", sfxId: "sparkle" },
        { animation: "wobble", lineId: "say.butterfly-3", sfxId: "leaf" },
      ],
    },
    {
      id: "exit-to-home-yard", kind: "exit", toAreaId: "home-yard", arriveAt: { x: 780, y: 760 },
      labelId: "exit.home-yard", assetId: "sign-home-yard",
      position: { x: 110, y: 690 }, hitSize: { w: 160, h: 190 }, standAt: { x: 230, y: 750 },
    },
  ],
  hints: [{ lineId: "bear.count", targetObjectId: "garden-carrot-patch" }],
  marks: [
    { flag: "garden-basket-full", assetId: "basket-full", position: { x: 1450, y: 640 }, size: { w: 150, h: 130 } },
    { flag: "count-carrots-medium", assetId: "basket-full", position: { x: 1370, y: 760 }, size: { w: 150, h: 130 } },
    { flag: "count-carrots-hard", assetId: "bird", position: { x: 1080, y: 380 }, size: { w: 84, h: 84 } },
  ],
};
