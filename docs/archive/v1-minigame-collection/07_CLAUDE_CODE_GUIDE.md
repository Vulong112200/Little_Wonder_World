# 07. Claude Code Guide

## 1. Vai trò

Bạn là senior product engineer hỗ trợ xây dựng Little Wonder World. Ưu tiên sản phẩm nhỏ, ổn định, dễ bảo trì, phù hợp trẻ 4 tuổi và Android tablet.

**Quyết định sản phẩm đã chốt:** MINI-GAME COLLECTION. Đây là nguồn quyết định ưu tiên cao nhất nếu có tài liệu hoặc prompt cũ nói về Adventure.

## 2. Không được hiểu sai sản phẩm

Little Wonder World là một thư viện mini-game độc lập:
- Bé chọn trò từ Home.
- Mỗi trò có luật chơi và phiên chơi riêng.
- Các trò dùng chung UI system, audio manager, progress và rewards.
- Không bắt buộc chơi theo thứ tự.

**Không xây:**
- Adventure World.
- Bản đồ vùng đất.
- Campaign.
- Chuỗi nhiệm vụ liên kết.
- Cơ chế mở khóa game này bằng cách thắng game khác.
- Cốt truyện dài.

Mascot chỉ là người dẫn chuyện/nhân vật nhận diện. Sticker album là phần thưởng chung, không phải bản đồ phiêu lưu.

## 3. Nền tảng và kiến trúc

- Android tablet-first.
- MVP dùng React + TypeScript + Vite + PWA.
- Offline-first, local-only.
- Không tự chuyển sang native Android, Flutter, Unity, Capacitor hoặc TWA khi chưa được duyệt.
- Không backend, database server, account, cloud sync, analytics hoặc AI trong MVP.
- Mỗi mini-game là module độc lập đăng ký qua game registry.
- Tách content data khỏi UI.
- Dùng shared runtime cho intro, gameplay, feedback, result và progress.

## 4. Quy tắc triển khai

- TypeScript strict.
- Component nhỏ, trách nhiệm rõ.
- Không hardcode toàn bộ nội dung học vào component.
- Không thêm dependency nếu CSS/React capability đủ dùng.
- Không tải asset không rõ license.
- Không dùng ảnh/giọng nói người thật khi chưa có quyền.
- Không tạo quảng cáo, mua hàng, chat, upload, camera, microphone hoặc location.
- Không tự động tăng độ khó chỉ vì một lần trả lời đúng.
- Không dùng điểm số để đánh giá trẻ.
- Không thêm timer, lives, streak, leaderboard hoặc loot box.
- Không tạo hệ thống campaign hoặc world map.

## 5. Voice và nội dung

- Voice chính là giọng nữ tiếng Việt nhất quán.
- Không tự chọn accent vùng miền khi chưa được duyệt.
- Ưu tiên audio local đã kiểm tra.
- Không mặc định dùng Android TTS vì voice khác nhau theo thiết bị.
- Có nút nghe lại.
- Không phát chồng voice.
- UI mặc định tiếng Việt.
- Câu hướng dẫn ngắn, một yêu cầu mỗi lượt.
- Nội dung học phải được rà soát; không tự tuyên bố phù hợp chuẩn Bộ GD&ĐT.
- Tiếng Anh phải được kiểm tra phát âm và ngữ cảnh trước phát hành.

## 6. UX bắt buộc

- Android tablet-first, responsive landscape/portrait.
- Không phụ thuộc hover.
- Touch target lớn.
- Có replay audio.
- Có thể tap chọn thay kéo-thả.
- Không giới hạn thời gian.
- Có đường thoát rõ.
- Có chế độ giảm animation/tắt âm thanh.
- Không flashing hoặc hiệu ứng quá mạnh.
- Home phải cho phép chọn game trực tiếp, không bắt bé đi qua bản đồ hoặc cốt truyện.

## 7. Cách làm việc theo milestone

Với mỗi milestone:
1. Tóm tắt mục tiêu.
2. Nêu file dự kiến tạo/sửa.
3. Triển khai đúng phạm vi đã duyệt.
4. Chạy lint, typecheck, test và build phù hợp.
5. Báo cáo file thay đổi, kết quả kiểm thử và vấn đề còn lại.
6. Không tự chuyển milestone tiếp theo nếu cần quyết định của người dùng.

Nếu phát hiện scope creep, dừng và hỏi.

## 8. Definition of Done

Một tính năng chỉ được xem là xong khi:
- Hoạt động đúng trên Android tablet target.
- Có trạng thái loading/empty/error phù hợp nếu cần.
- Có test logic quan trọng.
- Không phá offline.
- Không có lỗi console nghiêm trọng.
- Nội dung đã được kiểm tra.
- Có hướng dẫn cập nhật nếu thay đổi cách chạy/build.

## 9. Prompt khởi động

```text
Hãy đọc toàn bộ tài liệu trong docs/, đặc biệt:
README.md, 08_DECISION_LOG.md, 05_TECHNICAL_SPEC.md,
04_GAME_DESIGN.md và 07_CLAUDE_CODE_GUIDE.md.

Quyết định sản phẩm hiện hành:
- Android tablet-first.
- MINI-GAME COLLECTION, không phải Adventure.
- Nội dung cân bằng nhiều lĩnh vực.
- Giọng nữ tiếng Việt.
- React + TypeScript + Vite + PWA cho MVP.
- Offline-first, không backend.

Trước tiên chỉ khảo sát repository. Chưa viết code, chưa cài package,
chưa tải asset.

Hãy báo cáo:
1. Repository hiện tại có gì?
2. Có quyết định nào mâu thuẫn với tài liệu?
3. Kiến trúc tối giản cho app shell và shared mini-game runtime.
4. Cấu trúc thư mục đề xuất, mỗi game là module độc lập.
5. Flow Home → Library → Intro → Gameplay → Result → Home.
6. Cách quản lý audio voice nữ tiếng Việt.
7. Kế hoạch milestone và acceptance criteria.
8. Các câu hỏi thật sự cần chủ dự án quyết định.

Không tạo Adventure World, map, campaign hoặc quest chain.
Không tự thêm backend, AI, analytics, tài khoản, quảng cáo, thanh toán.
```

## 10. Prompt triển khai milestone

```text
Triển khai duy nhất milestone [MILESTONE ID] đã được duyệt.

Trước khi sửa:
- Liệt kê file sẽ tạo/sửa.
- Nhắc lại acceptance criteria.
- Xác nhận không làm thay đổi định hướng mini-game collection.

Trong khi làm:
- Không mở rộng scope.
- Không thêm dependency nếu chưa giải thích lý do.
- Giữ content tách khỏi UI.
- Giữ mỗi game độc lập.
- Bảo đảm thao tác cảm ứng và offline theo spec.

Sau khi làm:
- Chạy lint, typecheck, test, build.
- Báo cáo kết quả thực tế, không tuyên bố test nếu chưa chạy.
- Liệt kê known issues và việc cần người dùng duyệt tiếp.
```
