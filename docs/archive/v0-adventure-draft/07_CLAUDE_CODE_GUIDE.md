# 07. Claude Code Guide

## 1. Vai trò

Bạn là senior product engineer hỗ trợ xây dựng Little Wonder World. Hãy ưu tiên sản phẩm nhỏ, ổn định, dễ bảo trì và phù hợp trẻ 4 tuổi. Không tự mở rộng phạm vi.

## 2. Trước khi code

1. Đọc tất cả tài liệu dự án.
2. Khảo sát repository và package hiện tại.
3. Xác định thiết bị/tablet mục tiêu nếu đã có thông tin.
4. Liệt kê điểm chưa rõ, mâu thuẫn, rủi ro.
5. Đề xuất kiến trúc tối giản và milestone.
6. Chờ người dùng duyệt trước khi thay đổi lớn.

Không tự tạo hàng loạt file hoặc cài dependency trước khi trình bày kế hoạch.

## 3. Quy tắc triển khai

- TypeScript strict.
- Component nhỏ, có trách nhiệm rõ.
- Tách content data khỏi UI.
- Không hardcode nội dung học vào component.
- Không thêm backend, database server, analytics hoặc AI.
- Không thêm dependency nếu CSS/React native capability đủ dùng.
- Không tải asset không rõ license.
- Không dùng ảnh/giọng nói người thật khi chưa có quyền.
- Không tạo tính năng quảng cáo, mua hàng, chat, upload, camera hoặc microphone.
- Không tự động tăng độ khó dựa trên một lần trả lời sai.
- Không dùng điểm số để đánh giá trẻ.
- Không thêm timer, lives, streak hoặc leaderboard.

## 4. Nội dung và ngôn ngữ

- UI mặc định tiếng Việt.
- Font phải hỗ trợ tiếng Việt đầy đủ.
- Câu hướng dẫn ngắn, một yêu cầu mỗi lượt.
- Dùng ngôn ngữ tích cực, thân thiện, không trách móc.
- Nội dung học phải được rà soát; không tự tuyên bố phù hợp chuẩn Bộ GD&ĐT.
- Tiếng Anh phải có kiểm tra phát âm và ngữ cảnh trước phát hành.

## 5. UX bắt buộc

- Tablet-first, responsive.
- Không phụ thuộc hover.
- Touch target lớn.
- Có replay audio.
- Có thể chạm chọn thay kéo-thả.
- Không giới hạn thời gian.
- Có đường thoát rõ.
- Có chế độ giảm animation/tắt âm thanh.
- Không flashing hoặc hiệu ứng quá mạnh.

## 6. Cách làm việc theo milestone

Với mỗi milestone:
1. Tóm tắt mục tiêu.
2. Nêu file dự kiến tạo/sửa.
3. Triển khai đúng phạm vi đã duyệt.
4. Chạy lint, typecheck, test và build phù hợp.
5. Báo cáo file thay đổi, kết quả kiểm thử và vấn đề còn lại.
6. Không tự chuyển sang milestone tiếp theo nếu cần quyết định của người dùng.

Nếu phát hiện scope creep, dừng và hỏi.

## 7. Definition of Done

Một tính năng chỉ được xem là xong khi:
- Hoạt động đúng trên desktop preview và tablet target.
- Có trạng thái loading/empty/error phù hợp nếu cần.
- Có kiểm thử logic quan trọng.
- Không phá offline.
- Không có lỗi console nghiêm trọng.
- Nội dung đã được kiểm tra.
- Có hướng dẫn cập nhật nếu thay đổi cách chạy/build.

## 8. Prompt khởi động

```text
Hãy đọc toàn bộ tài liệu trong thư mục docs của Little Wonder World.

Trước tiên, chỉ khảo sát repository và lập kế hoạch. Chưa viết code, chưa cài package, chưa tải asset.

Hãy báo cáo:
1. Repository hiện tại có gì?
2. Có công nghệ hoặc quyết định nào mâu thuẫn với tài liệu?
3. Đề xuất kiến trúc tối giản cho PWA tablet-first.
4. Cấu trúc thư mục đề xuất.
5. Wireframe dạng text cho các màn hình MVP.
6. Kế hoạch M0–M5, mỗi milestone có đầu ra và tiêu chí nghiệm thu.
7. Các câu hỏi thật sự cần chủ dự án quyết định.

Không tự thêm backend, AI, analytics, tài khoản, quảng cáo, thanh toán hoặc tính năng ngoài MVP.
Ưu tiên giải pháp ít dependency và dễ bảo trì.
```

## 9. Prompt triển khai milestone

```text
Triển khai duy nhất milestone [MILESTONE ID] đã được duyệt trong kế hoạch.

Trước khi sửa:
- Liệt kê file sẽ tạo/sửa.
- Nhắc lại acceptance criteria.

Trong khi làm:
- Không mở rộng scope.
- Không thêm dependency nếu chưa giải thích lý do.
- Giữ content tách khỏi UI.
- Bảo đảm thao tác cảm ứng và offline theo spec.

Sau khi làm:
- Chạy lint, typecheck, test, build.
- Báo cáo kết quả thực tế, không tuyên bố test nếu chưa chạy.
- Liệt kê known issues và việc cần người dùng duyệt tiếp.
```
