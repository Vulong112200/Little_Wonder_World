# 04. Game Design Document

## 1. Product format

**Tên:** Little Wonder World  
**Thể loại:** Educational mini-game collection  
**Độ tuổi:** 4–6  
**Thiết bị:** Android tablet  
**Phong cách hình ảnh:** Minh họa 2D dễ thương, màu tươi/pastel, hình khối rõ, ít chi tiết gây nhiễu.

### Quyết định bắt buộc
Đây là thư viện mini-game độc lập. Không thiết kế:
- Bản đồ thế giới phiêu lưu.
- Các vùng đất cần đi qua theo thứ tự.
- Campaign hoặc chuỗi nhiệm vụ.
- Cốt truyện dài liên kết các trò.
- Cơ chế yêu cầu thắng trò A mới được chơi trò B.

Có thể dùng mascot và một lớp phần thưởng chung, nhưng chúng chỉ hỗ trợ nhận diện thương hiệu và động viên nhẹ nhàng.

## 2. Cấu trúc màn hình

### 2.1. Home
- Logo/tên ứng dụng.
- Mascot chào bé bằng một câu ngắn.
- Các thẻ mini-game lớn, minh họa rõ.
- Các nhóm nội dung: Tiếng Việt, Toán, Logic, Khám phá, English, Sáng tạo.
- Nút Parent Mode tách biệt.
- Có thể có mục “Chơi tiếp” nếu bé đã từng chơi; không tự phát video/âm thanh.

### 2.2. Game detail / intro
- Hình minh họa trò chơi.
- Tên trò bằng câu ngắn.
- Mascot đọc mục tiêu.
- Nút “Chơi”.
- Nút nghe lại.
- Không hiển thị đoạn hướng dẫn dài.

### 2.3. Gameplay
- Một mục tiêu chính trên màn hình.
- Tối đa 2–3 lựa chọn ở cấp độ đầu.
- Vùng chạm rộng.
- Nút nghe lại, tạm dừng và về Home.
- Không có timer hoặc lives.

### 2.4. Result
- Phản hồi tích cực, ngắn.
- Một sticker/vật phẩm trang trí nhỏ nếu phù hợp.
- Nút “Chơi lại” và “Về nhà”.
- Không có điểm số gây áp lực hoặc xếp hạng.

## 3. Danh mục mini-game

### Nhóm A: Tiếng Việt
**Game: Tìm đồ vật**
- Mascot đọc tên đồ vật hoặc mô tả ngắn.
- Bé chọn hình đúng trong 2–3 lựa chọn.
- Chủ đề: đồ dùng, thức ăn, con vật, gia đình, phương tiện.
- Mở rộng: phân loại từ theo nhóm, nghe âm đầu khi bé sẵn sàng.

### Nhóm B: Toán học
**Game: Đếm cà rốt**
- Bé chạm hoặc kéo cà rốt vào giỏ.
- Mỗi vật được đếm bằng giọng đọc.
- Ghép nhóm vật với thẻ số.
- Bắt đầu 1–3, mở rộng 1–5; chỉ mở rộng tiếp khi phù hợp.

### Nhóm C: Logic và hình học
**Game: Ghép hình**
- Nhận diện hình tròn, vuông, tam giác.
- Ghép hình vào bóng tương ứng.
- Phân loại theo màu, hình hoặc kích thước.
- Có lựa chọn chạm thay kéo-thả.

### Nhóm D: Khám phá thế giới
**Game: Nhà của động vật**
- Bé đưa con vật về môi trường sống phù hợp.
- Ghép con vật với thức ăn hoặc đặc điểm.
- Nội dung phải được kiểm tra chính xác, tránh đơn giản hóa sai.

### Nhóm E: Tiếng Anh
**Game: English Listening**
- Nghe một từ tiếng Anh.
- Chọn hình phù hợp.
- Có nút nghe lại.
- Chủ đề ban đầu: màu sắc, số, con vật, lời chào.
- Không yêu cầu trẻ đọc/viết tiếng Anh.
- Đưa vào giai đoạn mở rộng sau khi audio đã được kiểm tra.

### Nhóm F: Sáng tạo
**Game: Góc sáng tạo**
- Tô màu tự do.
- Chọn sticker trang trí tranh.
- Ghép âm thanh/nhạc cụ.
- Tạo bức tranh đơn giản.
- Không chấm điểm sản phẩm nghệ thuật.
- Đưa vào giai đoạn mở rộng.

## 4. Vòng lặp của một mini-game

1. Bé chọn một thẻ trò chơi ở Home.
2. Màn hình giới thiệu đọc luật chơi ngắn.
3. Bé nhấn “Chơi”.
4. Game hiển thị một nhiệm vụ.
5. Bé thao tác.
6. Game phản hồi hoặc đưa gợi ý.
7. Sau số lượt ngắn phù hợp, hiển thị kết quả.
8. Bé chọn chơi lại hoặc về Home.

Mỗi game tự quản lý trạng thái nội bộ. Khi thoát game, trạng thái phiên có thể kết thúc an toàn; tiến độ tổng quan được lưu qua hệ thống chung.

## 5. Chuẩn chung cho mini-game

Mỗi game phải có:
- ID ổn định.
- Tên và lĩnh vực học.
- Độ tuổi gợi ý.
- Mức độ.
- Thời lượng ước tính.
- Hình minh họa.
- Hướng dẫn dạng text và audio.
- Luật chơi.
- Cơ chế gợi ý.
- Phản hồi đúng/chưa đúng.
- Cách kết thúc.
- Bộ test logic.

Các game phải độc lập về logic, không import trực tiếp logic của nhau. Chỉ dùng shared components và game runtime chung.

## 6. Độ khó

Dùng ba mức nội bộ:
- Intro: giới thiệu luật, ít lựa chọn, có mẫu.
- Easy: bé tự thao tác với gợi ý khi cần.
- Medium: tăng nhẹ số lượng hoặc độ đa dạng.

Không tự động tăng độ khó chỉ vì bé trả lời đúng một lần. Không dùng thời gian hoàn thành để đánh giá năng lực.

## 7. Phản hồi

### Khi đúng
- “Con tìm được rồi!”
- “Mình đếm đủ 3 củ cà rốt!”
- Hiệu ứng ngắn, âm lượng vừa phải.

### Khi chưa đúng
- “Mình thử lại nhé.”
- “Cùng đếm từng củ nào.”
- Gợi ý trực quan, không trừ điểm.

Không dùng buzzer, màn hình đỏ, mất mạng hoặc từ ngữ trách móc.

## 8. Audio và voice direction

- Một giọng nữ tiếng Việt nhất quán làm giọng dẫn chính.
- Chưa mặc định giọng miền Bắc, miền Nam hay miền Trung; chọn accent sau khi nghe thử trên tablet và được chủ dự án duyệt.
- Câu ngắn, rõ, tốc độ vừa phải, thân thiện nhưng không quá trẻ con.
- Có nút nghe lại.
- Lời hướng dẫn không chồng lên hiệu ứng âm thanh.
- Nhạc nền độc lập với voice và có thể tắt.
- Ưu tiên audio thu sẵn/đã kiểm duyệt cho bản phát hành; không phụ thuộc giọng TTS bất kỳ trên thiết bị.

## 9. UX cho trẻ 4 tuổi

- Tablet-first, hỗ trợ landscape và portrait.
- Nút lớn, vùng chạm rộng (mục tiêu khoảng 64 CSS px trở lên).
- Không phụ thuộc hover.
- Không đặt nút quan trọng sát mép.
- Text ngắn, cỡ lớn, font hỗ trợ tiếng Việt.
- Tương phản tốt; không chỉ dùng màu để phân biệt.
- Không flashing, rung mạnh hoặc parallax gây khó chịu.
- Có thể chạm chọn thay cho kéo-thả.
- Có thể tắt nhạc/âm thanh và giảm animation.

## 10. Phần thưởng

Dùng một album sticker hoặc bộ sưu tập trang trí chung:
- Sticker con vật.
- Tranh tô màu.
- Vật trang trí tĩnh.
- Hình nền mới.

Phần thưởng chỉ là động viên nhẹ. Không có loot box, tiền ảo, vòng quay ngẫu nhiên, streak, leaderboard hoặc mua hàng.

## 11. Parent Mode

Có thể mở bằng thao tác giữ lâu hoặc câu hỏi do người lớn thiết lập; không dùng câu hỏi toán mà trẻ có thể tự trả lời.

Tính năng:
- Cài âm lượng voice và nhạc nền.
- Bật/tắt lời đọc.
- Chọn nhóm trò chơi.
- Cài lời nhắc nghỉ.
- Xem tiến độ ở mức khái quát.
- Xóa toàn bộ tiến độ.

Không yêu cầu email, tên thật, ngày sinh hoặc ảnh trẻ.
