import type { AreaDefinition } from "../../../contracts";

export const pondForest: AreaDefinition = {
  id: "pond-forest",
  titleId: "area.pond-forest",
  backgroundAssetId: "bg-pond-forest",
  walkArea: [{ x: 100, y: 560 }, { x: 960, y: 560 }, { x: 940, y: 850 }, { x: 60, y: 850 }],
  spawn: { x: 270, y: 760 },
  objects: [
    {
      id: "forest-bush", kind: "prop", labelId: "object.bush", assetId: "bush",
      position: { x: 320, y: 520 }, hitSize: { w: 210, h: 170 }, standAt: { x: 330, y: 670 },
      stickerId: "find-hedgehog",
      reactions: [
        { animation: "peek", lineId: "say.bush", sfxId: "leaf" },
        { animation: "peek", lineId: "say.bush-2", sfxId: "leaf" },
      ],
    },
    {
      id: "pond-animal-sign", kind: "activity", gameId: "animal-homes", labelId: "object.animal-sign", assetId: "animal-sign",
      invitationLineId: "invite.animal-homes", completedFlag: "pond-animals-home",
      position: { x: 580, y: 500 }, hitSize: { w: 200, h: 210 }, standAt: { x: 580, y: 670 },
    },
    {
      id: "npc-turtle", kind: "npc", characterId: "npc-turtle", labelId: "character.npc-turtle", assetId: "turtle",
      position: { x: 850, y: 560 }, hitSize: { w: 200, h: 150 }, standAt: { x: 760, y: 700 },
      activityObjectId: "pond-animal-sign",
      lineIds: ["turtle.hello", "turtle.fish", "turtle.homes"],
      after: { flag: "pond-animals-home", lineIds: ["turtle.thanks", "turtle.fish", "turtle.again"] },
    },
    {
      id: "pond-frog", kind: "prop", labelId: "object.frog", assetId: "frog",
      position: { x: 1150, y: 690 }, hitSize: { w: 180, h: 160 }, standAt: { x: 930, y: 750 },
      stickerId: "find-frog",
      reactions: [
        { animation: "jump", lineId: "say.frog", sfxId: "water" },
        { animation: "bounce", lineId: "say.frog-2", sfxId: "pop" },
        { animation: "jump", lineId: "say.frog-3", sfxId: "water" },
      ],
    },
    {
      id: "exit-to-home-yard", kind: "exit", toAreaId: "home-yard", arriveAt: { x: 1330, y: 780 },
      labelId: "exit.home-yard", assetId: "sign-home-yard",
      position: { x: 110, y: 700 }, hitSize: { w: 160, h: 190 }, standAt: { x: 230, y: 760 },
    },
  ],
  hints: [{ lineId: "turtle.homes", targetObjectId: "pond-animal-sign" }],
  marks: [
    { flag: "pond-animals-home", assetId: "mark-animals", position: { x: 1360, y: 560 }, size: { w: 300, h: 200 } },
    { flag: "animal-homes-medium", assetId: "flower", position: { x: 712, y: 610 }, size: { w: 70, h: 88 } },
    { flag: "animal-homes-hard", assetId: "butterfly", position: { x: 990, y: 420 }, size: { w: 90, h: 90 } },
  ],
};
