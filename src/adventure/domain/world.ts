import type { AreaDefinition, Point, Reaction, WorldObject } from "../../contracts";
import { distance, nearestInside } from "./geometry";
import { createMove, positionAt, RUN_SPEED, type Move } from "./movement";

export type WorldIntent =
  | { type: "tapGround"; at: Point }
  | { type: "tapObject"; objectId: string }
  | { type: "arrived"; moveId: number };

export interface WorldState {
  areaId: string;
  /** Vị trí khi đứng yên; đang đi thì là điểm xuất phát. */
  position: Point;
  move: Move | null;
  /** Vật sẽ tương tác khi tới nơi. */
  pendingObjectId: string | null;
  /** Số lần đã tương tác từng vật, để phản ứng và câu thoại thay phiên theo thứ tự. */
  touches: Record<string, number>;
  lastMoveId: number;
}

export type WorldEffect =
  | { type: "objectReacted"; objectId: string; reaction: Reaction }
  | { type: "npcSpoke"; objectId: string; lineId: string; activityObjectId?: string }
  | { type: "activityOffered"; objectId: string; gameId: string }
  | { type: "areaEntered"; areaId: string }
  | { type: "screenRequested"; screen: "library" | "stickers" };

export interface WorldEnv {
  area: AreaDefinition;
  flags: readonly string[];
  now: number;
}

interface Step {
  state: WorldState;
  effects: WorldEffect[];
}

const ALREADY_THERE = 8;

export const enterWorld = (area: AreaDefinition): WorldState => ({
  areaId: area.id, position: area.spawn, move: null, pendingObjectId: null, touches: {}, lastMoveId: 0,
});

/** App xuống nền hoặc rời thế giới: đi tới đích luôn, bỏ ý định đang chờ. */
export const settle = (state: WorldState): WorldState =>
  state.move ? { ...state, position: state.move.to, move: null, pendingObjectId: null } : state;

export function step(state: WorldState, intent: WorldIntent, env: WorldEnv): Step {
  switch (intent.type) {
    case "tapGround":
      return walk(state, nearestInside(env.area.walkArea, intent.at), null, env);
    case "tapObject": {
      const object = env.area.objects.find(({ id }) => id === intent.objectId);
      return object ? walk(state, object.standAt, object, env) : { state, effects: [] };
    }
    case "arrived": {
      // moveId cũ nghĩa là bé đã đổi hướng: không được mở nhầm vật trước đó.
      if (state.move?.id !== intent.moveId) return { state, effects: [] };
      const object = env.area.objects.find(({ id }) => id === state.pendingObjectId);
      const standing = { ...state, position: state.move.to, move: null, pendingObjectId: null };
      return object ? interact(standing, object, env) : { state: standing, effects: [] };
    }
  }
}

function walk(state: WorldState, to: Point, object: WorldObject | null, env: WorldEnv): Step {
  const from = state.move ? positionAt(state.move, env.now) : state.position;
  if (distance(from, to) < ALREADY_THERE) {
    const standing = { ...state, position: to, move: null, pendingObjectId: null };
    return object ? interact(standing, object, env) : { state: standing, effects: [] };
  }
  const hurry = object !== null && state.move !== null && state.pendingObjectId === object.id;
  const id = state.lastMoveId + 1;
  const move = createMove(id, from, to, env.now, hurry ? RUN_SPEED : undefined);
  return { state: { ...state, position: from, move, pendingObjectId: object?.id ?? null, lastMoveId: id }, effects: [] };
}

function interact(state: WorldState, object: WorldObject, env: WorldEnv): Step {
  const count = state.touches[object.id] ?? 0;
  const touched = { ...state, touches: { ...state.touches, [object.id]: count + 1 } };
  const turn = <T>(items: readonly T[]) => items[count % items.length]!;

  switch (object.kind) {
    case "prop":
      return { state: touched, effects: [{ type: "objectReacted", objectId: object.id, reaction: turn(object.reactions) }] };
    case "npc": {
      const lines = object.after && env.flags.includes(object.after.flag) ? object.after.lineIds : object.lineIds;
      return {
        state: touched,
        effects: [{ type: "npcSpoke", objectId: object.id, lineId: turn(lines), activityObjectId: object.activityObjectId }],
      };
    }
    case "activity":
      return { state, effects: [{ type: "activityOffered", objectId: object.id, gameId: object.gameId }] };
    case "exit":
      return {
        state: { ...state, areaId: object.toAreaId, position: object.arriveAt },
        effects: [{ type: "areaEntered", areaId: object.toAreaId }],
      };
    case "screen":
      return { state, effects: [{ type: "screenRequested", screen: object.screen }] };
  }
}
