# 08. Product Decision Log

Tài liệu này ghi lại các quyết định sản phẩm hiện hành để tránh Claude Code hiểu nhầm khi tiếp tục phát triển.

## DEC-001: Product format

**Status:** Accepted  
**Decision:** Little Wonder World là mini-game collection.

- Bé chọn trò từ Home/Library.
- Mỗi mini-game có luật chơi và phiên chơi độc lập.
- Các trò dùng chung UI, audio, progress, rewards và Parent Mode.
- Không có Adventure World, world map, campaign hoặc quest chain.

Quyết định này thay thế mọi định hướng Adventure được nhắc trong bản nháp hoặc hội thoại trước đó.

## DEC-002: Target device

**Status:** Accepted  
**Decision:** Android tablet là nền tảng ưu tiên.

- Thiết kế tablet-first.
- Hỗ trợ landscape và portrait.
- MVP ưu tiên PWA cài từ Chrome Android.
- Chưa triển khai APK/native app hoặc phát hành Google Play nếu chưa có quyết định riêng.

## DEC-003: Learning balance

**Status:** Accepted  
**Decision:** Phát triển cân bằng sáu lĩnh vực:
1. Tiếng Việt.
2. Toán.
3. Logic và hình học.
4. Khám phá thế giới.
5. Tiếng Anh.
6. Sáng tạo.

Không yêu cầu mỗi phiên chơi có đủ sáu lĩnh vực. Roadmap nội dung cần theo dõi độ phủ để tránh tập trung quá mức vào một lĩnh vực.

## DEC-004: Voice

**Status:** Accepted  
**Decision:** Dùng một giọng nữ tiếng Việt làm narrator chính.

- Accent vùng miền chưa chốt.
- Ưu tiên audio local đã được kiểm duyệt.
- Không phụ thuộc mặc định vào Android TTS.
- Voice, music và SFX có âm lượng riêng.

## DEC-005: Technical architecture

**Status:** Accepted for MVP  
**Decision:** React + TypeScript + Vite + PWA, offline-first, local-only.

- Không backend.
- Không account/cloud sync.
- Không AI hoặc analytics.
- Không tự chuyển sang native/Flutter/Unity nếu chưa được duyệt.
- Mỗi mini-game là module riêng, dùng shared game runtime.

## DEC-006: Child safety

**Status:** Accepted  
**Decision:** Không quảng cáo, mua hàng, chat, external links trong child flow, tracking, camera, microphone hoặc location. Có Parent Mode và chức năng xóa tiến độ.

## Quy tắc khi có mâu thuẫn

Ưu tiên theo thứ tự:
1. Quyết định mới nhất do chủ dự án xác nhận.
2. File này (`08_DECISION_LOG.md`).
3. `01_PRODUCT_VISION.md`, `04_GAME_DESIGN.md`, `05_TECHNICAL_SPEC.md`.
4. Các bản nháp hoặc prompt cũ.

Nếu vẫn có mâu thuẫn, dừng và hỏi chủ dự án. Không tự đoán.
