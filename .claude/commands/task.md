---
description: Làm đúng một task trong roadmap
argument-hint: <task-id, ví dụ P2-03>
---
Làm task **$ARGUMENTS** trong `docs/06_ROADMAP_AND_ACCEPTANCE.md`. Không có ID thì lấy task chưa tick đầu tiên của phase hiện tại.

1. Kiểm tra phase trước đã qua gate và phụ thuộc đã xong. Chưa thì dừng và báo.
2. Đọc Decision Log và tài liệu liên quan theo bảng trong `CLAUDE.md`. Xem code hiện có.
3. Nêu mục tiêu, tiêu chí, file sẽ đụng tới. Task 🔐 hoặc cần cài package: chờ người dùng duyệt.
4. Làm đúng phạm vi, thay đổi nhỏ nhất. Logic quan trọng có test.
5. Chạy typecheck, lint, test, build nếu đã có. Báo kết quả thật.
6. Cập nhật tài liệu bị ảnh hưởng, tick task, sửa mục Trạng thái.
7. Dừng, nêu việc chưa kiểm tra được (nhất là trên tablet) và task kế tiếp. Không commit nếu chưa được yêu cầu.
