// Nút Back của Android lùi một mục trong history; hết mục thì app đóng.
// Ta giữ một mục chốt chặn: Back lùi khỏi nó, app xử lý rồi tiến lại đúng mục đó.
// Dùng forward() chứ không pushState lại, vì Chrome bỏ qua mục được tạo khi không có cú chạm.
const GUARD = "back-guard";

/** Gọi trong xử lý cú chạm Bắt đầu. */
export function armBackButton() {
  if (history.state !== GUARD) history.pushState(GUARD, "");
}

/** `handler` trả về false khi không xử lý, để lần Back sau thoát app. Trả về hàm hủy. */
export function onBackButton(handler: () => boolean) {
  const listener = () => {
    if (history.state === GUARD) return; // vừa tiến lại chốt chặn
    if (handler()) history.forward();
  };
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}
