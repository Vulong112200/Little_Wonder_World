import { describe, expect, test } from "vitest";
// Test được phép đối chiếu nhiều module.
import { contains, distance, isConvex } from "../adventure/domain/geometry";
import { WALK_SPEED } from "../adventure/domain/movement";
import { hasArt } from "../ui";
import { areas, characters, HOME_AREA_ID, textOf } from ".";

const objects = areas.flatMap((area) => area.objects);
const unique = (ids: string[]) => expect(new Set(ids).size).toBe(ids.length);

test("ID không trùng", () => {
  unique(areas.map(({ id }) => id));
  unique(characters.map(({ id }) => id));
  areas.forEach((area) => unique(area.objects.map(({ id }) => id)));
  // Lối về nhà được phép trùng tên giữa các khu; vật có ghi vào save thì không.
  unique(objects.filter(({ kind }) => kind === "prop" || kind === "activity").map(({ id }) => id));
});

describe.each(areas)("khu $id", (area) => {
  test("hình học: vùng lồi, điểm đứng trong vùng, đi hết khu không quá 2 giây", () => {
    expect(isConvex(area.walkArea)).toBe(true);
    for (const point of [area.spawn, ...area.objects.map(({ standAt }) => standAt)]) {
      expect(contains(area.walkArea, point), JSON.stringify(point)).toBe(true);
    }
    const longest = Math.max(...area.walkArea.flatMap((a) => area.walkArea.map((b) => distance(a, b))));
    expect(longest / WALK_SPEED).toBeLessThanOrEqual(2);
  });

  test("vùng chạm đủ lớn, nằm trong cảnh, không chồng nhau", () => {
    for (const { id, position, hitSize } of area.objects) {
      expect(Math.min(hitSize.w, hitSize.h), id).toBeGreaterThanOrEqual(128);
      expect(position.x - hitSize.w / 2, id).toBeGreaterThanOrEqual(0);
      expect(position.x + hitSize.w / 2, id).toBeLessThanOrEqual(1600);
      expect(position.y + hitSize.h / 2, id).toBeLessThanOrEqual(900);
    }
    area.objects.forEach((a, i) =>
      area.objects.slice(i + 1).forEach((b) => {
        const apart =
          Math.abs(a.position.x - b.position.x) >= (a.hitSize.w + b.hitSize.w) / 2 ||
          Math.abs(a.position.y - b.position.y) >= (a.hitSize.h + b.hitSize.h) / 2;
        expect(apart, `${a.id} chồng ${b.id}`).toBe(true);
      }),
    );
  });

  test("mọi tham chiếu tồn tại", () => {
    const ids = area.objects.map(({ id }) => id);
    const lines = [area.titleId, ...area.hints.map(({ lineId }) => lineId)];
    area.hints.forEach(({ targetObjectId }) => expect(ids).toContain(targetObjectId));
    for (const object of area.objects) {
      lines.push(object.labelId);
      switch (object.kind) {
        case "prop":
          expect(object.reactions.length).toBeGreaterThan(0);
          expect(object.reactions.length).toBeLessThanOrEqual(3);
          lines.push(...object.reactions.flatMap(({ lineId }) => lineId ?? []));
          break;
        case "npc":
          expect(characters.map(({ id }) => id)).toContain(object.characterId);
          if (object.activityObjectId) expect(ids).toContain(object.activityObjectId);
          lines.push(...object.lineIds, ...(object.after?.lineIds ?? []));
          break;
        case "activity":
          lines.push(object.invitationLineId);
          expect(area.marks.map(({ flag }) => flag)).toContain(object.completedFlag);
          break;
        case "exit": {
          const target = areas.find(({ id }) => id === object.toAreaId);
          if (!target) throw new Error(`${object.id} dẫn tới khu không tồn tại`);
          expect(contains(target.walkArea, object.arriveAt)).toBe(true);
          break;
        }
      }
    }
    const art = [area.backgroundAssetId, ...area.objects.map((o) => o.assetId), ...area.marks.map((m) => m.assetId)];
    art.forEach((id) => expect(hasArt(id), id).toBe(true));
    lines.forEach((id) => expect(textOf(id), id).not.toBe(""));
  });

  test("đi thẳng về được sân nhà", () => {
    if (area.id === HOME_AREA_ID) return;
    expect(area.objects.some((o) => o.kind === "exit" && o.toAreaId === HOME_AREA_ID)).toBe(true);
  });
});
