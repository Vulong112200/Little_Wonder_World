import type { SaveData } from "../contracts";

// Hàm thuần trên SaveData. Không có gì đổi thì trả về đúng save cũ để khỏi ghi lại.

const withItem = (items: string[], item: string) => (items.includes(item) ? items : [...items, item]);

export function visitArea(save: SaveData, areaId: string): SaveData {
  const { world } = save;
  const visitedAreaIds = withItem(world.visitedAreaIds, areaId);
  if (visitedAreaIds === world.visitedAreaIds && world.lastAreaId === areaId) return save;
  return { ...save, world: { ...world, lastAreaId: areaId, visitedAreaIds } };
}

export function discoverObject(save: SaveData, objectId: string): SaveData {
  const discoveredObjectIds = withItem(save.world.discoveredObjectIds, objectId);
  if (discoveredObjectIds === save.world.discoveredObjectIds) return save;
  return { ...save, world: { ...save.world, discoveredObjectIds } };
}
