import type { PointerEvent } from "react";

// Ngoài hàm vì onPick làm React render lại và tạo handler mới giữa lúc kéo. Chỉ có một ngón chính nên một biến là đủ.
let start: { x: number; y: number } | null = null;

/**
 * Kéo là cách phụ (DEC-009): chạm vật rồi chạm đích luôn làm được y như vậy.
 * Gắn kết quả vào vật kéo được; đích là phần tử có `data-target`.
 */
export function dragToTarget(onPick: () => void, onDrop: (target: string) => void) {
  const reset = (element: HTMLElement) => {
    start = null;
    element.style.translate = "";
    element.style.zIndex = "";
    element.style.pointerEvents = "";
  };
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!event.isPrimary) return;
      start = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
      onPick();
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const { currentTarget: element, clientX, clientY } = event;
      if (!start) return;
      // Đổi style trực tiếp: không render React theo từng cú di tay.
      element.style.translate = `${clientX - start.x}px ${clientY - start.y}px`;
      element.style.zIndex = "5";
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      const { currentTarget: element, clientX, clientY } = event;
      if (!start) return;
      const moved = Math.hypot(clientX - start.x, clientY - start.y) > 16;
      element.style.pointerEvents = "none"; // để tìm phần tử nằm dưới
      const target = moved ? document.elementFromPoint(clientX, clientY)?.closest<HTMLElement>("[data-target]") : null;
      reset(element);
      if (target) onDrop(target.dataset.target!);
    },
    onPointerCancel: (event: PointerEvent<HTMLElement>) => reset(event.currentTarget),
  };
}
