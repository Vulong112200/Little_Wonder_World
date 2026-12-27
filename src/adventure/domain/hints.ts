import type { AreaDefinition } from "../../contracts";

/** Gợi ý đầu tiên còn mới với bé: khu chưa ghé hoặc trò chưa hoàn thành. Hết thì im lặng. */
export function pickHint(area: AreaDefinition, flags: readonly string[], visitedAreaIds: readonly string[]) {
  return area.hints.find(({ targetObjectId }) => {
    const target = area.objects.find(({ id }) => id === targetObjectId);
    if (target?.kind === "exit") return !visitedAreaIds.includes(target.toAreaId);
    if (target?.kind === "activity") return !flags.includes(target.completedFlag);
    return true;
  });
}
