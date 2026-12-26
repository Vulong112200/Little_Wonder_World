# 06. MVP Roadmap & Acceptance Criteria

## 1. Chiến lược MVP

Xây một thư viện mini-game nhỏ nhưng hoàn chỉnh. Không xây Adventure World hoặc hệ thống campaign.

MVP cần chứng minh:
1. Bé có thể tự chọn trò từ Home.
2. Các mini-game dùng chung runtime và UX.
3. Game độc lập, thêm game mới không phải viết lại app shell.
4. Voice nữ tiếng Việt rõ ràng.
5. Hoạt động offline trên Android tablet.
6. Nội dung bước đầu có độ phủ cân bằng.

## 2. Phạm vi MVP

### App shell
- Home.
- Game library.
- Màn hình giới thiệu game.
- Gameplay.
- Result.
- Parent Mode cơ bản.

### Bốn mini-game đầu tiên
1. **Đếm cà rốt:** Toán, số lượng 1–5.
2. **Tìm đồ vật:** Tiếng Việt, vốn từ và nhận diện hình ảnh.
3. **Ghép hình:** Logic, hình dạng và phân loại.
4. **Nhà của động vật:** Khám phá thế giới tự nhiên.

Bốn trò này là lát cắt đầu tiên. Tiếng Anh và Sáng tạo phải có trong content roadmap kế tiếp, không bị bỏ quên chỉ vì không nằm trong bản MVP đầu tiên.

### Nội dung
- Mỗi trò có một số lượt/nhiệm vụ ngắn, đủ để kiểm tra framework.
- Mỗi trò có audio hướng dẫn hoặc audio phản hồi đã được kiểm tra.
- Asset nhất quán, có license rõ.
- Không cần tài khoản, cloud sync, AI hoặc speech recognition.

## 3. Milestone

### M0: Discovery & design
- Khảo sát repository.
- Chốt stack Android-first PWA.
- Chốt flow Home → Library → Game → Result → Home.
- Wireframe.
- Chốt narrator voice direction và asset plan.
- Chưa code mini-game.

### M1: App shell
- React app shell.
- Home và library.
- Navigation.
- Design tokens.
- Touch components.
- PWA manifest và offline app shell.

### M2: Shared mini-game runtime
- Game registry.
- Game definition types.
- Intro/gameplay/result lifecycle.
- Audio manager.
- Feedback/hint system.
- Progress persistence cơ bản.

### M3: First mini-game
- Hoàn thiện Đếm cà rốt.
- Hỗ trợ tap và drag nếu phù hợp.
- Hints, replay audio, retry.
- Unit tests.

### M4: Three additional mini-games
- Tìm đồ vật.
- Ghép hình.
- Nhà của động vật.
- Content tách khỏi UI.
- Kiểm thử logic từng game.

### M5: Parent Mode & polish
- Cài voice/music/SFX volume.
- Reset progress.
- Session break reminder.
- Sticker album đơn giản.
- Accessibility pass.
- Không thêm streak/leaderboard.

### M6: Android device validation
- Cài PWA trên tablet Android mục tiêu.
- Test offline sau cache.
- Test landscape/portrait.
- Test audio.
- Test touch.
- Test reload/update và persistence.
- Sửa lỗi trước khi cho bé dùng.

### M7: Balanced content expansion
- English listening.
- Góc sáng tạo.
- Thêm nội dung Tiếng Việt, Toán, Logic, Khám phá.
- Rà soát chất lượng học liệu trước khi phát hành.

## 4. Acceptance criteria

### Product
- Home hiển thị các trò chơi rõ ràng.
- Bé có thể vào game trong vài thao tác.
- Mỗi game có thể mở độc lập.
- Không có bản đồ phiêu lưu, campaign hoặc chuỗi nhiệm vụ.
- Không có phạt khi trả lời sai.
- Không có quảng cáo, mua hàng, link ngoài hoặc đăng nhập.
- Có thể dừng và về Home dễ dàng.

### UX
- Touch target lớn và tách biệt.
- Không phụ thuộc hover.
- Có replay instruction.
- Text ngắn, audio rõ.
- Không có timer hoặc lives.
- Có thể tap thay drag-and-drop.

### Technical
- Build production thành công.
- App shell và bốn game MVP hoạt động offline sau khi cache.
- Progress lưu cục bộ.
- Reload không làm mất dữ liệu đã lưu.
- Reset hoạt động.
- PWA cài được trên Android tablet mục tiêu.
- Không có lỗi console nghiêm trọng trong luồng chơi chính.

### Content
- Đáp án chính xác.
- Giọng đọc khớp text.
- Tiếng Việt hiển thị đúng dấu.
- Hình ảnh đúng nội dung.
- Không có asset không rõ license.
- Các lĩnh vực được theo dõi trong roadmap cân bằng.

## 5. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Mỗi game có UX khác nhau | Dùng shared game runtime |
| App thành một danh sách icon nhàm chán | Dùng minh họa, mascot và tương tác riêng cho từng game |
| Scope tăng quá nhanh | Chốt bốn game MVP |
| Voice Android không nhất quán | Dùng audio clip local đã duyệt |
| Bé khó kéo-thả | Luôn có tap alternative |
| PWA không offline đúng | Test trên tablet thật |
| Một lĩnh vực chiếm quá nhiều | Theo dõi ma trận content theo lĩnh vực |
| Claude tạo kiến trúc quá mức | Milestone nhỏ, không backend ở MVP |

## 6. Ngoài phạm vi MVP

- Adventure world, map, campaign.
- AI tutor hoặc hội thoại tự do.
- Speech recognition.
- Multiplayer.
- Cloud sync.
- User account.
- Store payment.
- Leaderboard, streak, loot box.
- 3D world.
- Avatar editor phức tạp.
- Hệ thống phân tích phát triển trẻ.
- Google Play release nếu chưa có quyết định riêng.
