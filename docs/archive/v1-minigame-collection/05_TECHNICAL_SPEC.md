# 05. Technical Specification

## 1. Định hướng kỹ thuật

**Target:** Android tablet trước tiên.  
**Delivery MVP:** PWA cài được từ Chrome trên Android.  
**Architecture:** Offline-first, local-only, không backend.

PWA là lựa chọn khởi đầu để giảm chi phí và độ phức tạp. Không tự chuyển sang Kotlin, Flutter, Capacitor hoặc TWA trong MVP. Nếu sau này cần APK/Google Play, hãy lập ADR riêng và đánh giá sau khi PWA đã được kiểm chứng trên thiết bị thật.

### Stack đề xuất
- React
- TypeScript strict
- Vite
- CSS Modules hoặc Tailwind CSS, chọn một
- Vite PWA plugin / Workbox cho Service Worker
- IndexedDB cho tiến độ; localStorage chỉ dành cho cài đặt nhỏ
- HTMLAudioElement cho audio clip; Web Audio API cho hiệu ứng ngắn nếu cần

Không dùng Unity/3D engine ở MVP. Không cần server, account, analytics hoặc AI.

## 2. Kiến trúc ứng dụng

Tách các lớp:

- `app`: bootstrap, layout, navigation.
- `features/home`: màn hình chính.
- `features/library`: danh sách và lọc mini-game.
- `features/game-session`: luồng intro → gameplay → result.
- `core/game-runtime`: contract và runtime chung cho game.
- `games/<game-id>`: logic riêng của từng mini-game.
- `content`: dữ liệu nhiệm vụ, câu hỏi, text, audio IDs.
- `services/audio`: phát voice, nhạc nền, SFX, queue.
- `services/storage`: IndexedDB/local settings.
- `features/progress`: tiến độ tổng.
- `features/rewards`: album sticker/phần thưởng nhẹ.
- `features/parent`: Parent Mode.
- `ui`: button, card, modal, typography, touch target.

Ví dụ cấu trúc:

```text
src/
  app/
  core/
    game-runtime/
    game-registry/
    content-types/
  features/
    home/
    library/
    game-session/
    progress/
    rewards/
    parent/
  games/
    count-carrots/
    find-object/
    shape-match/
    animal-habitat/
  content/
    vi/
    en/
  services/
    audio/
    storage/
  ui/
public/
  assets/
    images/
    audio/
      narrator-female-vi/
      sfx/
      music/
```

Không cần tạo tất cả thư mục ngay từ đầu; chỉ tạo khi milestone cần dùng.

## 3. Mini-game contract

Mỗi mini-game đăng ký với game registry bằng metadata:
- `id`
- `title`
- `category`
- `ageRange`
- `difficulty`
- `estimatedMinutes`
- `thumbnail`
- `instructionText`
- `instructionAudioId`
- `component` hoặc game entry point

Game module phải độc lập và chỉ phụ thuộc vào shared runtime/types. Không import logic từ game khác.

Ví dụ TypeScript khái niệm:

```ts
type SkillArea =
  | "vietnamese"
  | "math"
  | "logic"
  | "discovery"
  | "english"
  | "creativity";

type Difficulty = "intro" | "easy" | "medium";

interface GameDefinition {
  id: string;
  title: string;
  skillArea: SkillArea;
  ageRange: [number, number];
  difficulty: Difficulty;
  estimatedMinutes: number;
  thumbnail: string;
  instructionText: string;
  instructionAudioId?: string;
}
```

Không nhất thiết dùng nguyên schema này nếu khảo sát repository cho thấy có phương án tốt hơn; nhưng phải giữ nguyên tắc registry và tách content khỏi UI.

## 4. Audio system

- Dùng một narrator nữ tiếng Việt nhất quán.
- Lưu clip trong asset local, đặt ID ổn định.
- Dùng manifest ánh xạ `audioId` → asset path.
- Có queue hoặc cơ chế dừng clip trước khi phát clip khác.
- Không phát voice và voice khác chồng nhau.
- Có replay instruction.
- Nhạc nền, voice và SFX có volume riêng.
- Tất cả âm thanh có thể tắt trong Parent Mode.

Không mặc định dựa vào `speechSynthesis`/Android TTS vì voice, accent và chất lượng khác nhau theo thiết bị. Có thể nghiên cứu làm fallback sau, nhưng phải kiểm tra giọng nữ tiếng Việt thực tế trên tablet mục tiêu và được duyệt.

## 5. Data và persistence

Lưu cục bộ:
- Cài đặt âm lượng.
- Game đã chơi.
- Số lượt hoàn thành ở mức khái quát.
- Mức hỗ trợ đã dùng (nếu cần).
- Sticker đã mở.

Không lưu:
- Tên thật, địa chỉ, trường học.
- Ảnh hoặc video trẻ.
- Ghi âm giọng nói.
- Vị trí.
- Thông tin sức khỏe.
- Dữ liệu quảng cáo/tracking.

Cần có chức năng xóa dữ liệu dễ tìm trong Parent Mode. Không cần đồng bộ cloud.

## 6. Offline và PWA

- App shell, game modules, content và asset MVP được cache.
- Sau khi cài và cache lần đầu, các mini-game MVP hoạt động không cần mạng.
- Không có API bắt buộc.
- Không tải asset từ CDN trong lúc chơi.
- Nếu thiếu asset, dùng fallback và không crash.
- Có manifest, icon, theme color và service worker hợp lệ.
- Kiểm tra cập nhật phiên bản cache để tránh trộn code mới với asset cũ.
- Không tuyên bố offline hoàn toàn trước khi test trên Android thật.

## 7. Android tablet UX

- Ưu tiên landscape nhưng hỗ trợ portrait responsive.
- Không ép orientation nếu chưa xác nhận thiết bị và trải nghiệm.
- Không phụ thuộc hover.
- Dùng Pointer Events hoặc giải pháp touch tương thích.
- Touch target mục tiêu tối thiểu khoảng 64 CSS px.
- Có phương án tap thay drag-and-drop.
- Tránh gesture xung đột với cuộn trang và thao tác hệ điều hành.
- Kiểm tra safe areas, system bars, viewport và bàn phím ảo nếu có input.
- Test bằng Chrome Android trên tablet thật, không chỉ desktop responsive mode.

## 8. Accessibility và an toàn

- Nút có label rõ.
- Màu sắc không phải dấu hiệu duy nhất.
- Âm thanh có thể tắt.
- Animation có thể giảm.
- Tránh flashing.
- Không có quảng cáo, analytics, third-party trackers hoặc external links trong child flow.
- Không có chat, upload, camera, microphone hoặc location.
- Không có mua hàng.
- Parent Mode tách khỏi luồng chơi thông thường.

## 9. Content quality

Mỗi content item cần:
- ID ổn định.
- Lĩnh vực kỹ năng.
- Độ tuổi gợi ý.
- Đáp án đã kiểm tra.
- Text và audio đồng nhất.
- Nguồn/license asset.
- Người rà soát nội dung.
- Content version.

Không đưa nội dung tạo tự động vào bản phát hành mà không có người kiểm tra. Nội dung tiếng Việt và tiếng Anh phải được rà soát về phát âm, từ vựng và ngữ cảnh.

## 10. Testing

- Unit test logic từng mini-game.
- Test game registry.
- Test navigation Home → Game → Result → Home.
- Test audio replay và không chồng voice.
- Test lưu tiến độ và reset.
- Test offline sau lần cài/cache đầu tiên.
- Test portrait/landscape.
- Test thao tác touch trên Android tablet thật.
- Test PWA install/update.
- Test không crash khi thiếu asset.

## 11. Build và phát hành

Scripts tối thiểu:
- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run lint`
- `npm run test`

Tên script có thể điều chỉnh theo repository. README phải hướng dẫn chạy local, build, preview và cài PWA trên Android. Chưa yêu cầu Google Play release trong MVP.
