# Little Wonder World

**Một thế giới nhỏ, nơi mỗi lần chạm là một điều mới để khám phá.**

Trò chơi phiêu lưu giáo dục cho trẻ khoảng 4 tuổi trên Android tablet. Bé dẫn một bạn nhỏ đi quanh ngôi làng bằng cách chạm, trò chuyện với hàng xóm, phát hiện điều bất ngờ và chơi các mini-game.

> **Trạng thái:** đang phát triển, chưa phát hành. Đã có bốn khu, bốn mini-game, tiến độ, sticker và Parent Mode; giọng đọc tổng hợp chưa được nghe duyệt, hình là hình tạm. Xem [Roadmap](docs/06_ROADMAP_AND_ACCEPTANCE.md).

## Quyết định cốt lõi

| Hạng mục | Quyết định |
|---|---|
| Sản phẩm | **Hybrid Adventure:** phiêu lưu là chính, mini-game độc lập bổ trợ |
| Khám phá | Tự do trong thế giới gọn, có gợi ý nhẹ, không khóa |
| Tương tác | Chạm |
| Mini-game | Mở từ thế giới và từ Thư viện |
| Bản đầu | 1 sân nhà + 3 khu, 4 mini-game |
| Học tập | Cân bằng sáu lĩnh vực, không chấm điểm |
| Giọng | Nữ, tiếng Việt |
| Kỹ thuật | React, TypeScript, Vite, đóng gói APK bọc web; thế giới bằng DOM + SVG/CSS |
| Dữ liệu | Trên máy, offline, không tài khoản |

Lý do và lịch sử: [Decision Log](docs/08_DECISION_LOG.md).

## Tài liệu

| Chủ đề | File |
|---|---|
| Tầm nhìn sản phẩm | [01](docs/01_PRODUCT_VISION.md) |
| Sư phạm, danh mục kỹ năng | [02](docs/02_PEDAGOGY_AND_LEARNING.md) |
| Liên hệ chương trình Việt Nam | [03](docs/03_VIETNAM_CURRICULUM_ALIGNMENT.md) |
| Gameplay, tương tác, tiến trình, phần thưởng | [04](docs/04_GAME_DESIGN.md) |
| Kiến trúc, contract, offline, hiệu năng | [05](docs/05_TECHNICAL_SPEC.md) |
| Roadmap, tiêu chí nghiệm thu, backlog | [06](docs/06_ROADMAP_AND_ACCEPTANCE.md) |
| Làm việc với Claude Code | [07](docs/07_CLAUDE_CODE_GUIDE.md) |
| Nhật ký quyết định, câu hỏi mở | [08](docs/08_DECISION_LOG.md) |
| Thế giới, nhân vật, câu chuyện | [09](docs/09_ADVENTURE_WORLD.md) |
| Đặc tả mini-game | [10](docs/10_MINIGAMES.md) |
| Dữ liệu và lưu trữ | [11](docs/11_DATA_AND_PERSISTENCE.md) |
| UX, design system, audio, bản địa hóa, asset | [12](docs/12_UX_AUDIO_AND_ASSETS.md) |
| Riêng tư, an toàn, kiểm thử | [13](docs/13_SAFETY_AND_TESTING.md) |
| Ma trận truy vết | [14](docs/14_TRACEABILITY.md) |
| Hướng dẫn cài và dùng cho phụ huynh | [16](docs/16_PARENT_GUIDE.md) |
| Tổng kết chuyển đổi | [15](docs/15_MIGRATION_SUMMARY.md) |
| Hồ sơ kiến trúc | [ADR-0001: công nghệ vẽ](docs/adr/0001-adventure-rendering.md) |

`docs/archive/` là bản cũ, không còn hiệu lực.

## Bắt đầu

1. **Người mới:** đọc 01 → 04 → 09 → 08.
2. **Lập trình:** thêm 05, 11, 06.
3. **Claude Code:** mở repo rồi gõ `/status`.

Chạy thử: cần Node 24, `npm ci` rồi `npm run dev`.

## Phạm vi

Sản phẩm gia đình, hỗ trợ vui chơi và làm quen kiến thức. Không thay thế trường mầm non, giáo viên, cha mẹ, sách, hoạt động ngoài trời hay đánh giá chuyên môn. Các mốc tuổi là gợi ý linh hoạt.
