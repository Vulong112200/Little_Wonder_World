# 12. UX, Audio, Localization & Assets

## 1. Nguyên tắc cho trẻ 4 tuổi

- Một việc chính mỗi màn hình. Mini-game: 2–3 lựa chọn ở mức đầu.
- Trong thế giới: tối đa 3 vật "mời gọi" cùng lúc; các vật khác vẫn chạm được nhưng đứng yên.
- Cùng một biểu tượng, cùng một vị trí, cùng một ý nghĩa ở mọi màn hình.
- Chạm nhầm không gây mất mát. Không có hộp thoại xác nhận trong luồng của bé.

## 2. Vùng chạm và bố cục

- Tối thiểu 64 CSS px, nút chính nên ≥ 96; khoảng cách ≥ 16.
- Nút quan trọng cách mép ≥ 24 px và tránh vùng cử chỉ hệ thống.
- Phản ứng khi **nhấc ngón** trên cùng mục tiêu; hiệu ứng nhấn hiện ngay khi chạm xuống.
- Landscape là chính, portrait vẫn chơi được (DEC-002). Không ép xoay.
- Không phụ thuộc hover. Dùng Pointer Events; `touch-action: manipulation` trong vùng chơi, không vô hiệu hóa zoom toàn app.

## 3. Design tokens [GIẢ ĐỊNH, chốt cùng Q-04]

Trong code: `src/ui/tokens.css`. Đổi giá trị thì sửa cả hai nơi.

| Token | Giá trị đề xuất |
|---|---|
| Nền | Kem ấm `#FFF8EC` |
| Chữ | Nâu đậm `#3B2F2F` |
| Hành động chính | Xanh lá `#2E7D4F`, chữ trắng |
| Điểm nhấn | Cam `#F28C38`, chỉ cho hình, không cho chữ nhỏ |
| Bo góc | 24 px |
| Chữ | Tối thiểu 24 px, nút 32 px; Parent Mode 18 px |
| Chuyển động | 150 / 300 / 600 ms, ease-out |

Font: một font tròn, hỗ trợ đầy đủ tiếng Việt, license cho phép đóng gói; lưu local.

Component: `BigButton`, `IconButton`, `Card`, `SpeechBubble`, `ActivityInvite`, `ScreenFrame`. Chỉ thêm khi có màn hình cần.

## 4. Accessibility

- Tương phản chữ ≥ 4.5:1; hình dạng/viền quan trọng ≥ 3:1.
- Không chỉ dùng màu để phân biệt đáp án: luôn kèm hình hoặc hoa văn.
- Mọi vật chạm được là `<button>` có nhãn.
- Mọi âm thanh có nghĩa đều có tín hiệu hình tương ứng.
- Theo `prefers-reduced-motion` và có công tắc riêng. Không nhấp nháy quá 3 lần/giây; thực tế nên không có nhấp nháy.
- Không giới hạn thời gian ở bất cứ đâu.

## 5. Giọng đọc và âm thanh

**Giọng [CHỐT]:** một giọng nữ tiếng Việt cho mọi lời dẫn và thoại. Đang dùng giọng Piper `vi_VN-vais1000-medium` (Q-03).

- Câu ≤ khoảng 10 từ, một yêu cầu mỗi câu. Ấm, rõ, chậm vừa; không giả giọng trẻ con.
- Dẫn dắt gọi bé là "con" hoặc "mình" **[GIẢ ĐỊNH]**; không gọi tên bé.
- Nút nghe lại luôn có. Voice không chồng voice; SFX không che voice.
- Nhạc nền nhẹ, nhỏ hơn voice rõ rệt, có khoảng nghỉ, không lặp liên tục. Âm lượng ban đầu: voice 1.0, SFX 0.6, music 0.3 **[GIẢ ĐỊNH]**.
- Không âm thanh giật mình.
- Khi phát triển dùng **file im lặng hoặc giọng tạm được đánh dấu `placeholder`**. Bản cho bé dùng chính thức không được còn placeholder. TTS sinh sẵn chỉ là phương án khi giọng được chủ dự án duyệt và license cho phép.

**Quy trình một câu thoại:** viết trong `locales/vi` → rà soát câu → thu → kiểm tra khớp chữ, phát âm → chuẩn hóa âm lượng → ghi manifest.

**Tạo giọng:** `npm run build:voice` đọc mọi câu trong `content` (trừ chữ cho người lớn), tạo file cho câu mới hoặc đã đổi và ghi `src/assets/voice.json`. Test báo lỗi nếu quên chạy. Chuẩn bị một lần trên máy phát triển, trong `build/voice/` (không đưa vào git):

1. `python -m venv build/voice/env`, rồi cài `piper-tts==1.9.2` vào đó.
2. Tải `vi_VN-vais1000-medium.onnx` và `.onnx.json` từ `rhasspy/piper-voices` trên Hugging Face, đổi tên thành `voice.onnx` và `voice.onnx.json`.
3. Có `ffmpeg` trong PATH.

Từ mượn đọc sai thì thêm vào `SAY` trong `scripts/voice.py` rồi chạy với `-- --all`. Giấy phép: dữ liệu giọng CC BY 4.0, phải giữ dòng ghi nguồn trong Parent Mode; Piper là GPL nhưng chỉ dùng lúc phát triển, không nằm trong app.

**Localization:** chữ và audio dùng chung `lineId`; thêm ngôn ngữ là thêm thư mục `locales/<mã>` và `audio/<mã>`. Bản đầu chỉ có `vi`, không làm UI chọn ngôn ngữ. Nội dung học tiếng Anh sau này là *content*, khác với ngôn ngữ giao diện.

## 6. Asset pipeline

| Loại | Định dạng | Quy ước |
|---|---|---|
| Vật, nhân vật, icon | SVG đã tối ưu | Ít node; bộ phận cần chuyển động là `<g id>` riêng |
| Nền cảnh | WebP 1600×900 (tối đa 2×), hoặc SVG đơn giản | ≤ 400 KB |
| Voice | M4A/AAC mono ~64 kbps | `audio/vi/<mã băm của câu>.m4a`, tra qua `voice.json` |
| SFX, music | M4A/AAC | ≤ 50 KB / ≤ 1 MB |
| Font | WOFF2 | Subset có đủ ký tự tiếng Việt |

- Tên file: `kebab-case`, trùng ID.
- Nguồn → tối ưu → `public/assets` → manifest (ID, đường dẫn, nguồn, license, người rà soát). Thiếu license thì không vào bản phát hành.
- Có **character sheet** và một cảnh mẫu được duyệt trước khi vẽ hàng loạt.
- Phase 2–5 dùng hình tạm đơn giản; không tải bộ asset lớn khi chưa được duyệt.
- Không dùng ảnh, giọng người thật khi chưa có quyền. Nội dung tạo tự động phải có người kiểm tra.

## 7. Quy ước soạn content

Mỗi mục có: ID ổn định, `skillIds`, tuổi gợi ý, câu thoại, đáp án đã kiểm tra, người rà soát, version. Công thức thêm nội dung: [07 §4](07_CLAUDE_CODE_GUIDE.md).
