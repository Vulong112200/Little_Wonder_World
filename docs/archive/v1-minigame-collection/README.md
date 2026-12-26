# Little Wonder World
## Bộ tài liệu khởi tạo game giáo dục cho trẻ 4–6 tuổi

**Tên dự án:** Little Wonder World (tên tạm thời)  
**Nền tảng ưu tiên:** Android tablet  
**Phong cách:** Bộ sưu tập mini-game độc lập  
**Định hướng học tập:** Cân bằng nhiều lĩnh vực  
**Giọng đọc:** Giọng nữ tiếng Việt  
**Nguyên tắc:** Chơi vui, học tự nhiên, offline-first, không quảng cáo.

> **Quyết định sản phẩm hiện hành:** Mini-game collection. Không triển khai Adventure World, bản đồ phiêu lưu, campaign hay chuỗi nhiệm vụ liên kết. Nếu tài liệu cũ hoặc prompt cũ có nhắc Adventure, hãy ưu tiên quyết định này.

## 1. Tóm tắt sản phẩm

Little Wonder World là một ứng dụng gồm nhiều trò chơi giáo dục ngắn. Bé vào màn hình chính, chọn một trò mình thích, nghe hướng dẫn bằng giọng nữ tiếng Việt và chơi bằng thao tác chạm/kéo-thả đơn giản.

Các mini-game độc lập về luật chơi và nội dung, nhưng dùng chung:
- Giao diện và điều hướng.
- Hệ thống âm thanh.
- Cách gợi ý và phản hồi tích cực.
- Lưu tiến độ cục bộ.
- Phần thưởng nhẹ nhàng.
- Chế độ phụ huynh.

Không cần cốt truyện phiêu lưu hoặc bản đồ thế giới. Có thể dùng một nhân vật dẫn chuyện/mascot chung để tạo sự thân thiện, nhưng nhân vật không biến ứng dụng thành game phiêu lưu.

## 2. Quyết định thiết kế đã chốt

| Hạng mục | Quyết định |
|---|---|
| Thiết bị | Android tablet trước |
| Hình thức | Mini-game collection |
| Nội dung | Cân bằng Tiếng Việt, Toán, Logic, Khám phá, Tiếng Anh, Sáng tạo |
| Voice | Một giọng nữ tiếng Việt nhất quán |
| Kiến trúc | Android-first, PWA, offline-first |
| Backend | Không cần ở MVP |
| Dữ liệu | Lưu cục bộ, không hồ sơ cá nhân của trẻ |

## 3. Tài liệu trong bộ này

| File | Mục đích |
|---|---|
| `01_PRODUCT_VISION.md` | Tầm nhìn, mục tiêu và nguyên tắc sản phẩm |
| `02_PEDAGOGY_AND_LEARNING.md` | Quan điểm giáo dục và nội dung phù hợp 4–6 tuổi |
| `03_VIETNAM_CURRICULUM_ALIGNMENT.md` | Định hướng bám chương trình Việt Nam và chuẩn bị lớp 1 |
| `04_GAME_DESIGN.md` | Thiết kế mini-game, màn hình, vòng lặp chơi |
| `05_TECHNICAL_SPEC.md` | Kiến trúc kỹ thuật Android-first PWA |
| `06_MVP_ROADMAP_AND_ACCEPTANCE.md` | Phạm vi MVP, milestone và tiêu chí nghiệm thu |
| `07_CLAUDE_CODE_GUIDE.md` | Quy tắc và prompt làm việc với Claude Code |
| `08_DECISION_LOG.md` | Nhật ký quyết định sản phẩm đã chốt |

`02_PEDAGOGY_AND_LEARNING.md` và `03_VIETNAM_CURRICULUM_ALIGNMENT.md` vẫn là nền tảng nội dung; thay đổi phong cách từ Adventure sang Mini-game không làm thay đổi các nguyên tắc giáo dục đó.

## 4. Cách giao cho Claude Code

1. Giải nén bộ tài liệu vào repository.
2. Đặt các file trong thư mục `docs/` (hoặc giữ thư mục riêng nếu repository đã có quy ước).
3. Yêu cầu Claude đọc `README.md`, `08_DECISION_LOG.md` và `07_CLAUDE_CODE_GUIDE.md` trước.
4. Cho Claude khảo sát repository và lập kế hoạch trước khi code.
5. Duyệt từng milestone. Không yêu cầu Claude xây toàn bộ ứng dụng trong một lần.

### Prompt khởi động

```text
Hãy đọc toàn bộ tài liệu trong docs/, đặc biệt README.md,
08_DECISION_LOG.md và 07_CLAUDE_CODE_GUIDE.md.

Quyết định sản phẩm hiện hành là MINI-GAME COLLECTION trên Android tablet.
Không triển khai Adventure World, bản đồ phiêu lưu, campaign hoặc chuỗi nhiệm vụ.

Trước tiên hãy khảo sát repository, chưa viết code và chưa cài package.
Báo cáo:
1. Công nghệ và cấu trúc hiện tại.
2. Điểm mâu thuẫn hoặc thiếu thông tin.
3. Kiến trúc Android-first PWA tối giản.
4. Cấu trúc thư mục đề xuất, trong đó mỗi mini-game là một module độc lập.
5. Luồng màn hình từ Home → chọn trò → chơi → kết quả → Home.
6. Kế hoạch milestone và acceptance criteria.
7. Các quyết định cần chủ dự án xác nhận.

Không tự thêm backend, tài khoản, AI, analytics, quảng cáo, thanh toán hoặc tính năng ngoài MVP.
```

## 5. Phạm vi và tuyên bố

Đây là sản phẩm gia đình tự xây dựng để hỗ trợ vui chơi và làm quen kiến thức. Không thay thế trường mầm non, giáo viên, cha mẹ, sách giấy, hoạt động ngoài trời hoặc đánh giá chuyên môn. Các mốc tuổi trong tài liệu là gợi ý linh hoạt, không phải chuẩn đánh giá phát triển cá nhân.
