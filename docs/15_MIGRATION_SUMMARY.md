# 15. Migration Summary (2026-12-26)

Chuyển từ Mini-game Collection sang Hybrid Adventure.

## 1. Đã khảo sát

Repo chỉ có tài liệu: không code, test, git hay `CLAUDE.md`. Đã đọc hai bộ:
- `archive/v0-adventure-draft/`: bản nháp phiêu lưu 6 vùng đất (8 file).
- `archive/v1-minigame-collection/`: bản Mini-game Collection (9 file).

Hai file sư phạm và chương trình học giống hệt nhau ở cả hai bộ.

**Thiếu trước đây:** đặc tả thế giới, di chuyển, NPC; contract kết quả mini-game; hai lối vào; schema, version, phục hồi save; ngưỡng hiệu năng; cách cài lên tablet; truy vết.

## 2. Tạo mới

`CLAUDE.md`, `.claude/` (settings, 4 lệnh), `09`–`15`, `adr/0001`, `archive/README.md`.

## 3. Cập nhật

| File | Thay đổi |
|---|---|
| README, 01, 04, 05, 06, 07 | Viết lại theo Hybrid Adventure, giữ các nguyên tắc còn đúng |
| 02 | Giữ nội dung; thêm học trong Adventure và danh mục kỹ năng |
| 03 | Giữ nội dung; thêm bảng hoạt động và nền tảng |
| 08 | DEC-001 Superseded; thêm DEC-007 đến DEC-015 và câu hỏi mở |

`06_MVP_ROADMAP_AND_ACCEPTANCE.md` đổi tên thành `06_ROADMAP_AND_ACCEPTANCE.md`.

## 4. Quyết định bị thay thế

| Cũ | Mới |
|---|---|
| Mini-game Collection là sản phẩm | Adventure là chính (DEC-007) |
| Cấm thế giới phiêu lưu, bản đồ | Thế giới 4 khu là trung tâm (DEC-012) |
| Home → Library → Game → Home | Thế giới ↔ mini-game, Library là lối vào thứ hai (DEC-010) |
| 6 vùng đất theo môn học (v0) | 1 sân nhà + 3 khu đời thường (DEC-012) |
| Chỉ ghép hình vào bóng | Ba mức, có ghép tranh (DEC-013) |
| localStorage cho cài đặt | Một bản save trong IndexedDB |

**Vẫn giữ:** không khóa trò bằng cách thắng trò khác, không cốt truyện dài bắt buộc, không quest chain.

## 5. Quyết định kiến trúc mới

- DOM + SVG/CSS, domain tách khỏi view, gate đo ở Phase 2 ([ADR-0001](adr/0001-adventure-rendering.md)).
- Đi thẳng trong vùng lồi, chưa cần pathfinding hay camera.
- Session host là nơi duy nhất biết nguồn mở và áp kết quả.
- Trò chỉ báo lượt và lúc xong; Runtime tạo kết quả.
- Một bản save có version và backup, ghi một lần cho tiến độ và phần thưởng.

## 6. Câu hỏi còn lại

Q-01 (tablet), Q-02 (cách cài), Q-03 (giọng), Q-04 (tên, hình), Q-06 (người rà soát): [08](08_DECISION_LOG.md).

## 7. Rủi ro

Lớn nhất: chưa đo DOM/SVG trên tablet thật; PWA cần HTTPS; giọng và hình là nút thắt nội dung; thế giới có thể thành menu trang trí nếu prop và NPC nghèo. Bảng đầy đủ ở [06](06_ROADMAP_AND_ACCEPTANCE.md).

## 8. Thứ tự triển khai

Duyệt Phase 0 → Foundation (thử PWA sớm) → Adventure prototype (gate) → Runtime + Đếm cà rốt → ba trò và hai khu → học tập, phần thưởng → hoàn thiện → chất lượng.
