# 06. MVP Roadmap & Acceptance Criteria

## 1. Chiến lược

Không xây cả sáu vùng đất ngay. MVP cần chứng minh:
1. Bé hiểu cách chơi.
2. Tương tác tablet mượt.
3. Lời đọc và phản hồi phù hợp.
4. Một vài dạng kiến thức có thể tái sử dụng.
5. Offline hoạt động đáng tin cậy.

## 2. MVP đề xuất

### Màn hình nền tảng
- Splash / loading.
- Trang chủ có nhân vật.
- Bản đồ 3 khu vực ban đầu.
- Chọn hoạt động.
- Màn hình chơi.
- Màn hình hoàn thành.
- Parent Mode tối giản.

### Ba mini-game đầu tiên
1. Đếm cà rốt: số lượng 1–5, chạm/kéo và ghép thẻ số.
2. Tìm đồ vật: màu sắc và từ vựng tiếng Việt.
3. Ghép hình: tròn, vuông, tam giác.

### Nội dung
- Khoảng 10–15 nhiệm vụ ngắn cho MVP.
- Mỗi nhiệm vụ có lời hướng dẫn ngắn.
- Có audio hoặc fallback text-to-speech chỉ khi giọng hệ thống phù hợp; ưu tiên audio thu sẵn được rà soát.
- Asset minh họa nhất quán, license rõ.

Tiếng Anh, nhận diện chữ cái đầy đủ, câu chuyện dài, tài khoản, đồng bộ cloud và AI không thuộc MVP.

## 3. Milestone

### M0: Discovery & design
- Kiểm tra repository.
- Chốt stack.
- Wireframe các màn hình.
- Chốt phong cách hình ảnh.
- Chốt cách phát audio.
- Chưa code mini-game.

### M1: App shell
- Responsive tablet layout.
- Home, map, navigation.
- Design tokens.
- Touch button.
- Audio manager.
- Offline app shell.

### M2: Mini-game framework
- Activity schema.
- Activity loader.
- Common instruction screen.
- Feedback system.
- Local progress.

### M3: First game
- Đếm cà rốt hoàn chỉnh.
- Hint, replay audio, retry.
- Unit tests.
- Test trên tablet.

### M4: Second and third games
- Tìm đồ vật.
- Ghép hình.
- Content data tách khỏi UI.

### M5: Parent Mode & polish
- Cài âm lượng.
- Reset progress.
- Session break reminder.
- Offline verification.
- Accessibility pass.

### M6: Child playtest có người lớn giám sát
- Quan sát bé có hiểu chỉ dẫn không.
- Ghi nhận điểm bé bối rối.
- Không yêu cầu bé tự đánh giá.
- Sửa UI và độ khó.
- Không thu âm/quay video nếu chưa có sự đồng ý phù hợp.

## 4. Acceptance criteria

### Product
- Bé có thể bắt đầu game trong tối đa vài thao tác.
- Không cần biết đọc để chơi.
- Không có nội dung phạt khi trả lời sai.
- Không có quảng cáo, mua hàng hoặc link ngoài.
- Có thể thoát/dừng dễ dàng.

### UX
- Các vùng chạm lớn và tách biệt.
- Không có thao tác bắt buộc cần độ chính xác cao.
- Có replay instruction.
- Text ngắn, có audio.
- Không có timer.

### Technical
- Build production thành công.
- App shell và MVP games hoạt động offline sau khi cache.
- Progress được lưu cục bộ.
- Reload không làm mất tiến độ.
- Reset hoạt động.
- Không có lỗi nghiêm trọng trên tablet mục tiêu.

### Content
- Đáp án chính xác.
- Giọng đọc khớp text.
- Tiếng Việt có dấu hiển thị đúng.
- Hình ảnh phù hợp nội dung.
- Không có asset không rõ license.

## 5. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Game giống bài tập hơn trò chơi | Bắt đầu từ tình huống và hành động |
| Quá nhiều nội dung, không hoàn thiện | Giữ MVP 3 mini-game |
| Audio khó nghe hoặc sai phát âm | Thu/duyệt audio trước |
| Bé khó kéo-thả | Luôn có phương án chạm |
| Màn hình quá kích thích | Hạn chế hiệu ứng, âm thanh |
| Asset thiếu đồng nhất | Chốt art direction và character sheet |
| Sai kiến thức | Người lớn rà soát content |
| Tablet khác nhau | Test thiết bị thật, responsive |
| Claude tạo kiến trúc quá mức | Milestone nhỏ, không backend ở MVP |

## 6. Ngoài phạm vi MVP

- AI tutor hoặc hội thoại tự do.
- Speech recognition.
- Multiplayer.
- Cloud sync.
- User account.
- Store payment.
- Leaderboard.
- 3D world.
- Avatar editor phức tạp.
- Hệ thống phân tích phát triển trẻ.
