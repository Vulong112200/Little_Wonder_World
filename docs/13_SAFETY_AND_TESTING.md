# 13. Privacy, Child Safety & Testing

## 1. Riêng tư [CHỐT: DEC-006]

- Không thu thập dữ liệu cá nhân; danh sách không lưu ở [11 §8](11_DATA_AND_PERSISTENCE.md).
- Không quyền camera, microphone, vị trí, danh bạ, thông báo.
- Không analytics, tracker, crash report gửi ra ngoài.
- Sau khi cài, app không gọi mạng ngoài việc kiểm tra bản mới của chính nó.
- Content-Security-Policy chỉ cho phép tài nguyên cùng nguồn (`default-src 'self'`).

## 2. An toàn trẻ em

| Nguy cơ | Biện pháp |
|---|---|
| Rời app qua link | Không có link ngoài trong luồng của bé |
| Vào cài đặt do chạm nhầm | Giữ 3 giây + xác nhận bằng chữ ([04 §9](04_GAME_DESIGN.md)) |
| Chơi quá lâu | Nhắc nghỉ, điểm dừng tự nhiên, không autoplay sang trò khác |
| Áp lực, xấu hổ | Không điểm, timer, buzzer, so sánh |
| Kích thích quá mức | Giới hạn animation, không nhấp nháy, giới hạn âm lượng |
| Thao túng | Phần thưởng cố định; không nhân vật buồn khi bé rời đi |
| Nội dung sai | Người lớn rà soát trước khi bé dùng |

Muốn bé không thoát khỏi app, phụ huynh dùng tính năng **ghim ứng dụng** của Android; app không tự khóa máy.

## 3. Chiến lược test

| Tầng | Kiểm tra gì |
|---|---|
| Unit | `geometry`, `movement`, reducer thế giới, luật từng trò, `pickLevel`, `applyResult`, phần thưởng, validate/migrate save |
| Content | Bộ kiểm tra ở [05 §5.4](05_TECHNICAL_SPEC.md) |
| Contract | Một bộ test chạy cho **mọi** trò trong registry: mount, xong, thoát giữa chừng, tạm dừng, dọn dẹp |
| Component | Nút, Lời mời, khung mini-game |
| E2E | Các luồng ở mục 4 |
| Thiết bị | Mục 5, trên tablet thật |
| Chơi thử | Mục 6 |

E2E chạy bằng `npm run test:e2e` (`tests/e2e/`): build thật trên Edge hoặc Chrome headless qua DevTools Protocol, không cần Playwright. Đây là kiểm tra trên máy tính, **không thay** kiểm tra trên tablet.

Mỗi logic quan trọng có test. Không skip test hoặc hạ ngưỡng để qua gate. Báo cáo chỉ ghi kết quả đã chạy thật.

## 4. Luồng E2E bắt buộc

1. Bắt đầu → sân nhà → Vườn Cà Rốt → chơi → xong → về đúng chỗ, có dấu ấn.
2. Thư viện → cùng trò → xong → về Thư viện; vào thế giới thấy dấu ấn.
3. Thoát giữa mini-game từ **cả hai** lối vào → về đúng nơi gọi.
4. Đang đi thì chạm vật khác → chỉ vật sau được mở.
5. Chạm liên tục vật hoạt động → chỉ một phiên.
6. Reload → tiến độ còn; reset → sạch.
7. Save hỏng → dùng backup, app vẫn chạy.
8. Thiếu ảnh/audio → vẫn chơi được.
9. Chơi trọn vẹn chỉ bằng chạm, không kéo.

## 5. Kiểm tra trên thiết bị

- Cài APK (DEC-018); bật chế độ máy bay; khởi động lại máy; mở và chơi cả bốn trò.
- Landscape, portrait, xoay giữa chừng.
- Xuống nền và quay lại; khóa màn hình lúc đang có voice; nút Back.
- Cập nhật bản mới giữ được tiến độ.
- Âm thanh qua loa tablet; các mức âm lượng.
- Hiệu năng theo [ADR-0001](adr/0001-adventure-rendering.md); kiểm tra lại với nội dung thật ở Phase 7.

**Test tự động trên tablet cắm USB:** `npm run build:apk` và `npm run build:apk -- --debug`, cài bản debug bằng `adb install -r`, rồi `node scripts/test-tablet.mjs`. Script **xóa dữ liệu của app APK** (không đụng Chrome hay app khác), nên không chạy trên bản bé đang chơi. Script kiểm tra: quyền và mạng, nút Back, xuống nền, một trò trọn vẹn, tắt hẳn, save hỏng, tắt quanh lúc đang ghi, cài đè bản phát hành. Đo hiệu năng trong app: `node scripts/measure-tablet.mjs --app`.

## 6. Chơi thử với bé

- Có người lớn; ngắn; bé dừng lúc nào cũng được.
- Quan sát: bé có hiểu chạm-để-đi không, chỗ nào bị lạc, chỗ nào chạm nhầm, có tự chọn hướng khác gợi ý không.
- Ghi chú về *thiết kế*, không ghi về năng lực của bé. Không ghi âm/quay phim nếu chưa có sự đồng ý phù hợp.
