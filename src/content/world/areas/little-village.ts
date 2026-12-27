import type { AreaDefinition } from "../../../contracts";

export const littleVillage: AreaDefinition = {
  id: "little-village",
  titleId: "area.little-village",
  backgroundAssetId: "bg-little-village",
  walkArea: [{ x: 120, y: 560 }, { x: 1480, y: 560 }, { x: 1540, y: 850 }, { x: 60, y: 850 }],
  spawn: { x: 1330, y: 740 },
  objects: [
    {
      id: "village-lost-basket", kind: "activity", gameId: "find-objects", labelId: "object.lost-basket", assetId: "basket-messy",
      invitationLineId: "invite.find-objects", completedFlag: "village-basket-tidy",
      position: { x: 370, y: 650 }, hitSize: { w: 230, h: 170 }, standAt: { x: 560, y: 740 },
    },
    {
      id: "npc-duck", kind: "npc", characterId: "npc-duck", labelId: "character.npc-duck", assetId: "duck",
      position: { x: 680, y: 530 }, hitSize: { w: 160, h: 200 }, standAt: { x: 820, y: 620 },
      activityObjectId: "village-lost-basket",
      lineIds: ["duck.hello", "duck.lost", "duck.help"],
      after: { flag: "village-basket-tidy", lineIds: ["duck.thanks", "duck.hello", "duck.again"] },
    },
    {
      id: "village-easel", kind: "activity", gameId: "art-corner", labelId: "object.easel", assetId: "easel",
      invitationLineId: "invite.art-corner", completedFlag: "village-painting-hung",
      position: { x: 910, y: 765 }, hitSize: { w: 170, h: 200 }, standAt: { x: 1050, y: 810 },
    },
    {
      id: "npc-hedgehog", kind: "npc", characterId: "npc-hedgehog", labelId: "character.npc-hedgehog", assetId: "hedgehog",
      position: { x: 735, y: 775 }, hitSize: { w: 160, h: 180 }, standAt: { x: 565, y: 825 },
      activityObjectId: "village-easel",
      lineIds: ["hedgehog.hello", "hedgehog.paint", "hedgehog.any"],
      after: { flag: "village-painting-hung", lineIds: ["hedgehog.thanks", "hedgehog.any", "hedgehog.again"] },
    },
    {
      id: "village-doorbell", kind: "prop", labelId: "object.doorbell", assetId: "doorbell",
      position: { x: 1005, y: 420 }, hitSize: { w: 150, h: 190 }, standAt: { x: 1005, y: 590 },
      stickerId: "find-doorbell",
      reactions: [
        { animation: "peek", lineId: "say.doorbell", sfxId: "bell" },
        { animation: "peek", lineId: "say.doorbell-2", sfxId: "bell" },
      ],
    },
    {
      id: "village-mailbox", kind: "prop", labelId: "object.mailbox", assetId: "mailbox",
      position: { x: 1270, y: 560 }, hitSize: { w: 140, h: 210 }, standAt: { x: 1160, y: 700 },
      stickerId: "find-mailbox",
      reactions: [
        { animation: "peek", lineId: "say.mailbox", sfxId: "paper" },
        { animation: "peek", lineId: "say.mailbox-2", sfxId: "paper" },
      ],
    },
    {
      id: "exit-to-home-yard", kind: "exit", toAreaId: "home-yard", arriveAt: { x: 270, y: 780 },
      labelId: "exit.home-yard", assetId: "sign-home-yard",
      position: { x: 1490, y: 690 }, hitSize: { w: 160, h: 190 }, standAt: { x: 1370, y: 750 },
    },
  ],
  hints: [{ lineId: "duck.help", targetObjectId: "village-lost-basket" }, { lineId: "hedgehog.paint", targetObjectId: "village-easel" }],
  marks: [
    { flag: "village-basket-tidy", assetId: "basket-tidy", position: { x: 150, y: 620 }, size: { w: 160, h: 140 } },
    { flag: "find-objects-medium", assetId: "flower", position: { x: 510, y: 500 }, size: { w: 80, h: 100 } },
    { flag: "village-painting-hung", assetId: "mark-picture", position: { x: 305, y: 472 }, size: { w: 76, h: 76 } },
    { flag: "art-corner-medium", assetId: "flower", position: { x: 1400, y: 540 }, size: { w: 80, h: 100 } },
    { flag: "art-corner-hard", assetId: "rainbow", position: { x: 700, y: 190 }, size: { w: 260, h: 140 } },
    { flag: "find-objects-hard", assetId: "bird", position: { x: 300, y: 102 }, size: { w: 84, h: 84 } },
  ],
};
