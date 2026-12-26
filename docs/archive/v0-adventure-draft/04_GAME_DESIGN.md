# 04. Game Design Document

## 1. Concept

**Tên:** Little Wonder World  
**Thể loại:** Casual educational adventure / mini-game collection  
**Độ tuổi:** 4–6  
**Thiết bị:** Tablet cảm ứng  
**Phong cách:** Minh họa 2D dễ thương, màu pastel tươi sáng, hình khối rõ, ít chi tiết gây nhiễu.

Bé có một người bạn đồng hành và khám phá thế giới gồm các khu vực. Không cần cốt truyện phức tạp.

## 2. Các khu vực

### A. Rừng Chữ Cái
Mục tiêu: nghe-nói, vốn từ, nhận diện chữ và âm.
- Tìm đồ vật theo chữ/âm.
- Ghép chữ với hình.
- Nghe tên đồ vật và chọn tranh.
- Kể chuyện tranh theo trình tự 2–3 hình.

### B. Vương Quốc Số Học
Mục tiêu: số lượng, đếm, so sánh.
- Thu hoạch cà rốt.
- Cho thú ăn đúng số lượng.
- Ghép thẻ số với nhóm vật.
- Chọn nhóm nhiều hơn/ít hơn.
- Thêm/bớt vật thể để hiểu cộng/trừ trực quan.

### C. Đảo Hình Học
Mục tiêu: hình dạng, màu sắc, kích thước, không gian.
- Thả hình vào bóng tương ứng.
- Phân loại theo màu/hình/kích thước.
- Tìm vật có hình dạng tương tự.
- Ghép mảnh hình đơn giản.

### D. Khu Rừng Khám Phá
Mục tiêu: tự nhiên và hiểu biết xã hội.
- Đưa con vật về môi trường phù hợp.
- Ghép con vật với thức ăn.
- Nhận biết cây, hoa, quả.
- Phân loại phương tiện giao thông.
- Chọn hành vi an toàn trong tình huống đơn giản.

### E. Thị Trấn English
Mục tiêu: làm quen tiếng Anh bằng nghe-nhìn.
- Nghe từ và chọn hình.
- Ghép từ với vật thể.
- Học lời chào, màu sắc, số, con vật.
- Bài hát/nghe âm ngắn có bản quyền phù hợp hoặc nội dung tự tạo.

### F. Xứ Sở Sáng Tạo
Mục tiêu: sáng tạo, cảm xúc, nghệ thuật.
- Tô màu tự do.
- Trang trí căn phòng.
- Chọn biểu cảm nhân vật theo tình huống.
- Ghép nhạc cụ với âm thanh.
- Tạo câu chuyện từ tranh.

## 3. Vòng lặp chơi

1. Mở bản đồ thế giới.
2. Chọn một khu vực.
3. Chọn nhiệm vụ ngắn.
4. Nghe nhân vật giới thiệu.
5. Chơi bằng chạm/kéo-thả.
6. Nhận phản hồi tích cực.
7. Nhận một vật trang trí hoặc thay đổi nhỏ trong thế giới.
8. Có thể chơi tiếp hoặc kết thúc.

Không ép hoàn thành tất cả nhiệm vụ. Không có countdown hoặc lives.

## 4. Mini-game MVP

### Mini-game 1: Đếm cà rốt
- Màn hình có một chú thỏ và giỏ.
- Bé kéo/chạm cà rốt để đưa vào giỏ.
- Âm thanh đọc số lần lượt.
- Cuối lượt bé chọn thẻ số phù hợp.
- Vòng đầu dùng 1–3 vật; tăng dần 1–5, sau đó 1–10 khi phụ huynh/logic mở khóa.
- Không tự động tăng độ khó quá nhanh.

### Mini-game 2: Tìm đồ vật
- Nhân vật đọc: “Con hãy tìm quả bóng màu đỏ”.
- Hiển thị 2–3 vật có kích thước lớn, dễ phân biệt.
- Bé chạm đáp án.
- Nếu chưa đúng, đọc lại và gợi ý.

### Mini-game 3: Ghép hình
- Hiển thị bóng của hình tròn/vuông/tam giác.
- Bé chọn hình phù hợp.
- Hỗ trợ chế độ chạm để chọn thay cho kéo-thả.

### Mini-game 4: Nhà của động vật
- Hiển thị 2–3 môi trường.
- Nhân vật hỏi cá sống ở đâu.
- Bé đưa cá về ao/biển phù hợp.
- Nội dung cần chính xác và tránh khái quát sai.

### Mini-game 5: English listening
- Phát âm thanh từ tiếng Anh.
- Hiển thị 2–3 tranh.
- Bé chạm tranh đúng.
- Có nút nghe lại.
- Không yêu cầu đọc từ tiếng Anh.

## 5. UX/UI

- Ưu tiên landscape tablet, nhưng responsive cho portrait.
- Nút lớn, vùng chạm rộng (mục tiêu tối thiểu khoảng 64 CSS px; ưu tiên lớn hơn).
- Không đặt các nút quan trọng sát mép.
- Tối đa 2–3 lựa chọn chính trên màn hình ở giai đoạn đầu.
- Icon cần dễ hiểu; mọi hành động quan trọng có lời đọc.
- Chữ ngắn, cỡ lớn, font hỗ trợ tiếng Việt đầy đủ.
- Tương phản đủ tốt; không chỉ dùng màu để phân biệt đáp án.
- Không dùng hiệu ứng nhấp nháy, rung mạnh, parallax gây khó chịu.
- Có nút Home, nghe lại, tạm dừng và thoát dễ tìm.

## 6. Phần thưởng

Phần thưởng không gây nghiện:
- Hoa mọc trong vườn.
- Thú cưng vui vẻ.
- Trang trí phòng.
- Mở thêm tranh tô màu.
- Bộ sưu tập sticker tĩnh.

Tránh:
- Loot box.
- Vòng quay ngẫu nhiên.
- Chuỗi đăng nhập hàng ngày.
- Bảng xếp hạng.
- Đồng hồ đếm ngược.
- Mua hàng trong ứng dụng.

## 7. Chế độ phụ huynh

Có thể mở bằng thao tác giữ lâu hoặc câu hỏi đơn giản do người lớn thiết lập, nhưng không dùng câu hỏi toán học mà bé có thể tự trả lời.

Tính năng:
- Cài thời lượng phiên hoặc lời nhắc nghỉ.
- Chọn bật/tắt âm thanh, giọng đọc.
- Chọn khu vực nội dung.
- Xem hoạt động gần đây ở mức khái quát.
- Xóa toàn bộ tiến độ.
- Không yêu cầu email, tên thật, ngày sinh hoặc ảnh trẻ.

## 8. Âm thanh và nội dung

- Giọng đọc Tiếng Việt tự nhiên, rõ, tốc độ vừa phải.
- Có nút phát lại.
- Không phát âm thanh tự động chồng lấn.
- Có thể tắt nhạc nền độc lập với lời hướng dẫn.
- Không dùng nhạc/hình ảnh có bản quyền nếu chưa có quyền sử dụng.
- Ưu tiên tự tạo hình minh họa nhất quán hoặc asset có license rõ ràng.
