# 07. Claude Code Guide

> Luật bắt buộc nằm ở [CLAUDE.md](../CLAUDE.md), được nạp tự động. File này là hướng dẫn chi tiết và công thức.

## 1. Bắt đầu phiên

1. `/status`: phase, task kế tiếp, câu hỏi đang chặn.
2. Đọc `08_DECISION_LOG.md` và tài liệu của task (bảng trong `CLAUDE.md`).
3. Xem code hiện có trước khi sửa.

## 2. Lệnh của dự án

| Lệnh | Việc |
|---|---|
| `/status` | Báo trạng thái, không sửa gì |
| `/task P2-03` | Làm đúng một task |
| `/gate 2` | Kiểm tra tiêu chí cuối phase |
| `/decision <tên>` | Soạn quyết định mới để duyệt |

## 3. Cách làm một task

1. Nhắc lại mục tiêu, tiêu chí, file dự kiến đụng tới.
2. Task 🔐: hỏi trước. Thiếu thông tin: hỏi, không đoán.
3. Làm thay đổi nhỏ nhất đủ đáp ứng; test cho logic quan trọng.
4. Chạy `typecheck`, `lint`, `test`, `build`. Báo kết quả thật, kể cả phần chưa kiểm tra được trên tablet.
5. Tick task, cập nhật mục Trạng thái, cập nhật tài liệu nếu hành vi đổi.
6. Dừng. Không tự sang phase sau.

**Sub-agent:** mặc định không dùng. Chỉ khi có việc độc lập thật sự chạy song song được và lợi ích lớn hơn chi phí context.

## 4. Công thức mở rộng

**Thêm một khu**
1. Thêm vào [09](09_ADVENTURE_WORLD.md) → được duyệt.
2. `content/world/areas/<id>.ts`: `walkArea` lồi, `spawn`, vật có `standAt`, lối về.
3. Thêm lối vào ở khu kề bên, câu thoại, asset, manifest.
4. Chạy test content. Không sửa `adventure/domain`.

**Thêm nhân vật:** `content/world/characters.ts` → câu thoại → vật `kind: "npc"` trong khu.

**Thêm vật:** một mục `kind: "prop"` với phản ứng, câu thoại, asset.

**Thêm mini-game**
1. Đặc tả theo mẫu ở [10 §3](10_MINIGAMES.md), có đủ bốn mức → được duyệt.
2. `minigames/games/<id>/`: component nhận `MiniGameProps`, luật tách thành hàm thuần có test.
3. `content/minigames/<id>.ts`; đăng ký vào registry; kỹ năng mới vào `skills.ts` và [02 §9](02_PEDAGOGY_AND_LEARNING.md).
4. Thêm **một** vật `activity` trong một khu; Library tự nhận từ registry.
5. Contract test phải qua. Không sửa `minigames/runtime`.

**Thêm chủ đề cho trò có sẵn:** chỉ thêm dữ liệu trong `content/minigames`, câu thoại, asset, người rà soát.

## 5. Dấu hiệu đang đi sai hướng

Dừng lại nếu bạn sắp:
- Làm màn hình khởi động là danh sách trò chơi.
- Để Adventure lại sau, hoặc gọi nó là "tùy chọn".
- Khóa khu/trò cho tới khi bé hoàn thành thứ khác.
- Cho mini-game biết mình được mở từ đâu, hoặc tự lưu tiến độ.
- Tính vị trí nhân vật trong component hoặc `setState` theo frame.
- Thêm engine, thư viện state, backend.
- Dùng nội dung trong `docs/archive/` làm yêu cầu.

## 6. Prompt mẫu

**Bắt đầu Phase 1** (sau khi duyệt tài liệu):

```text
Đọc CLAUDE.md và docs/06_ROADMAP_AND_ACCEPTANCE.md, sau đó chạy /task P1-01.
Liệt kê package và phiên bản định cài, lý do từng cái, rồi chờ tôi duyệt.
Chưa làm task khác.
```

**Kiểm tra trước khi qua phase:**

```text
/gate 2
Chỉ báo cáo đạt/chưa đạt kèm bằng chứng. Không sửa code, không hạ ngưỡng.
```
