import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (listener: () => void) => {
  const query = matchMedia(QUERY);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

/** Cài đặt của phụ huynh nếu có, không thì theo máy. */
export function useReducedMotion(setting: boolean | null): boolean {
  const system = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
  return setting ?? system;
}
