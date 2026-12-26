# 05. Technical Specification

## 1. Định hướng kỹ thuật

MVP nên là PWA chạy trên tablet, ưu tiên Android tablet và kiểm tra tương thích iPad Safari. Không cần backend ở giai đoạn đầu.

**Stack đề xuất**
- React
- TypeScript
- Vite
- CSS Modules hoặc Tailwind CSS (chọn một, không trộn tùy tiện)
- Web Audio API cho âm thanh cơ bản
- IndexedDB cho tiến độ nếu dữ liệu tăng; localStorage chỉ dùng cài đặt nhỏ
- Service Worker / Vite PWA plugin cho offline

Không dùng Unity/3D engine ở MVP. Trò chơi 2D tương tác đơn giản là đủ.

## 2. Kiến trúc logic

Tách thành các lớp:

- `app`: khởi động, routing, layout, trạng thái phiên.
- `world`: bản đồ, vùng đất, nhân vật, phần thưởng.
- `games`: logic mini-game độc lập.
- `content`: câu hỏi, nhiệm vụ, metadata, bản dịch.
- `audio`: phát lời đọc, hiệu ứng, quản lý âm lượng.
- `progress`: lưu tiến độ và cài đặt.
- `parent`: chế độ phụ huynh.
- `ui`: button, card, modal, touch target, animation.

UI không được chứa trực tiếp toàn bộ nội dung học. Mini-game lấy dữ liệu từ content module để có thể thêm bài mà không sửa logic.

## 3. Mô hình nội dung

Ví dụ schema TypeScript khái niệm:

```ts
type SkillArea =
  | "vietnamese"
  | "math"
  | "logic"
  | "discovery"
  | "english"
  | "creativity";

type Difficulty = "intro" | "easy" | "medium";

interface Activity {
  id: string;
  title: string;
  skillArea: SkillArea;
  ageRange: [number, number];
  difficulty: Difficulty;
  estimatedMinutes: number;
  instructionAudio?: string;
  instructionText: string;
  contentVersion: number;
}
```

Một câu hỏi mini-game có thể có:
- `promptText`
- `promptAudio`
- `illustration`
- `choices`
- `correctChoiceId`
- `hintText`
- `hintAudio`
- `feedbackCorrect`
- `feedbackTryAgain`

Không hardcode đáp án vào component giao diện.

## 4. Lưu dữ liệu

Lưu cục bộ:
- Cài đặt âm lượng.
- Hoạt động đã thử.
- Mốc hoàn thành đơn giản.
- Vật phẩm trang trí đã mở.

Không lưu:
- Tên thật, địa chỉ, trường học.
- Ảnh hoặc video trẻ.
- Ghi âm giọng nói.
- Vị trí.
- Thông tin sức khỏe.
- Dữ liệu quảng cáo hoặc tracking.

Cần có chức năng xóa dữ liệu dễ tìm trong Parent Mode.

## 5. Offline

- App shell và asset MVP phải được cache.
- Mini-game cốt lõi hoạt động không cần mạng.
- Không có API bắt buộc.
- Nếu thiếu audio/image, UI có fallback không crash.
- Có trang thông báo offline thân thiện cho chức năng tương lai cần mạng; MVP không nên có chức năng đó.

## 6. Touch và responsive

- Dùng Pointer Events hoặc thư viện hỗ trợ pointer/touch đáng tin cậy.
- Không phụ thuộc hover.
- Có thể chạm để chọn thay cho kéo-thả.
- Hạn chế thao tác kéo chính xác.
- Hỗ trợ xoay màn hình; không vỡ layout.
- Kiểm tra trên tablet thật, không chỉ desktop responsive preview.
- Tránh gesture xung đột với cuộn trang/hệ điều hành.
- Chặn double-tap zoom trong vùng game theo cách không làm hỏng accessibility; không vô hiệu hóa zoom toàn app nếu không cần thiết.

## 7. Accessibility và an toàn

- Nút có label rõ.
- Màu sắc không phải dấu hiệu duy nhất.
- Âm thanh có thể tắt.
- Animation có thể giảm.
- Tránh flashing.
- Không có quảng cáo, analytics, third-party trackers, external links cho trẻ.
- Không có chat, upload, camera, microphone hoặc location.
- Không có mua hàng.
- Parent Mode phải tách khỏi luồng chơi thông thường.

## 8. Chất lượng nội dung

Mỗi content item cần:
- ID ổn định.
- Độ tuổi gợi ý.
- Lĩnh vực kỹ năng.
- Đáp án đã kiểm tra.
- Text và audio đồng nhất.
- Nguồn/license asset.
- Người rà soát nội dung.
- Version.

Không đưa nội dung được tạo tự động vào bản phát hành mà không có người kiểm tra.

## 9. Kiểm thử

- Unit test logic đếm, so sánh, chấm kết quả.
- Component test các nút và trạng thái.
- Kiểm thử offline sau khi cài PWA.
- Kiểm thử portrait/landscape.
- Kiểm thử thao tác touch trên tablet thật.
- Kiểm tra audio không chồng lấn.
- Kiểm tra không mất tiến độ khi reload.
- Kiểm tra reset dữ liệu.
- Kiểm tra app không cần network sau lần cài/cache đầu tiên.

## 10. Build và phát hành

MVP:
- `npm run dev`
- `npm run build`
- `npm run preview`

Cần README hướng dẫn cài PWA trên Android/iPad. Không yêu cầu publish store ở giai đoạn đầu.
