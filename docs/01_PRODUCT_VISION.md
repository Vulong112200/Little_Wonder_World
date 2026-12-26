# 01. Product Vision

> Nền tảng: [DEC-007 Hybrid Adventure](08_DECISION_LOG.md). Tổng quan ngắn: [README](../README.md).

## 1. Tóm tắt

Little Wonder World là **trò chơi phiêu lưu giáo dục** cho trẻ khoảng 4 tuổi trên Android tablet. Bé dẫn một nhân vật đi quanh một thế giới nhỏ bằng cách chạm, gặp các bạn, phát hiện điều thú vị và chơi những mini-game có trong thế giới đó.

- **Adventure là trải nghiệm chính.** Mở ứng dụng là vào thế giới.
- **Mini-game là hoạt động bổ trợ độc lập**, chơi được từ thế giới hoặc từ Thư viện.

**Định vị:** Một thế giới nhỏ, nơi mỗi lần chạm là một điều mới để khám phá.

Sản phẩm phải giống một nơi bé muốn quay lại thăm, không phải bộ bài tập khoác áo trò chơi.

## 2. Người dùng

**Người chơi chính:** trẻ khoảng 4 tuổi, sau này có thể mở rộng tới 6.
- Có thể chưa biết đọc, chưa nhận diện hết chữ và số.
- Khả năng tập trung, ngôn ngữ, vận động tinh rất khác nhau.
- Tương tác bằng chạm, nghe và quan sát.

**Người đồng hành:** cha mẹ, cô chú, người chăm sóc.
- Chỉnh âm lượng, nhắc nghỉ, xem hoạt động ở mức khái quát, xóa tiến độ.
- Chơi và trò chuyện cùng bé; không dùng thông tin để gây áp lực.

## 3. Mục tiêu

1. Tạo trải nghiệm vui, an toàn, dễ hiểu cho trẻ 4 tuổi.
2. Khơi gợi tò mò qua khám phá tự do có gợi ý nhẹ.
3. Khuyến khích nghe hiểu, vốn từ và ngôn ngữ nói.
4. Hình thành cảm nhận số lượng, phân loại, so sánh, logic và không gian.
5. Làm quen tự nhiên, cảm xúc; về sau thêm tiếng Anh và sáng tạo.
6. Khuyến khích người lớn trò chuyện với bé sau khi chơi.
7. Chạy offline, không tài khoản, không cloud.
8. Thêm khu, nhân vật, mini-game mới mà không viết lại lõi.

## 4. Không phải mục tiêu

- Không phải thư viện trò chơi có Adventure làm nền trang trí.
- Không phải open world lớn hoặc cốt truyện dài phải theo thứ tự.
- Không ép đọc/viết trước tuổi, không luyện thi vào lớp 1.
- Không chấm điểm, xếp hạng, so sánh hoặc kết luận về năng lực, trí tuệ, mức phát triển của trẻ.
- Không tối ưu thời gian sử dụng, không cơ chế giữ chân.
- Không thu thập dữ liệu cá nhân, giọng nói, hình ảnh.
- Không thay thế người thật, vận động và đồ chơi thật.

## 5. Nguyên tắc thiết kế

| Nguyên tắc | Nghĩa là |
|---|---|
| World-first | Hoạt động nảy sinh từ thế giới: Bác Gấu cần đếm cà rốt, không phải "Bài 1: đếm" |
| Tự do có gợi ý | Mọi khu mở sẵn; nhân vật gợi ý, bé có quyền bỏ qua |
| Chạm là đủ | Không thao tác nào bắt buộc phải kéo, giữ hay dùng nhiều ngón |
| Audio-first, text-light | Chỉ dẫn quan trọng được đọc bằng giọng nữ tiếng Việt nhất quán |
| Cụ thể trước trừu tượng | Vật thể → số lượng/âm thanh → ký hiệu |
| No shame | Không mạng, timer, buzzer hay lời trách |
| Phiên ngắn | Mini-game khoảng 2–5 phút, dừng lúc nào cũng được. Đây là mục tiêu thiết kế, không phải khuyến nghị y khoa |
| Học cân bằng | Theo dõi độ phủ sáu lĩnh vực trong roadmap |
| Có người lớn | Gợi ý hoạt động ngoài màn hình khi phù hợp |
| Inclusive | Nghe lại, giảm chuyển động, tắt âm, thời gian phản hồi thoải mái |

## 6. Cấu trúc trải nghiệm

```mermaid
flowchart LR
  S["Chạm để bắt đầu"] --> W["THẾ GIỚI (trung tâm)"]
  W <--> A["Các khu"]
  W <--> G["Mini-game"]
  W <--> L["Thư viện"]
  L <--> G
  W <--> K["Tủ sticker"]
  W -. "giữ lâu" .-> P["Parent Mode"]
```

Chi tiết: [04 Game Design](04_GAME_DESIGN.md), [09 Adventure World](09_ADVENTURE_WORLD.md), [10 Mini-games](10_MINIGAMES.md).

## 7. Tiêu chí thành công

Đánh giá bằng quan sát chơi thử có người lớn, không bằng analytics:

- Bé tự di chuyển và tìm được ít nhất một điều thú vị mà không cần người lớn đọc hướng dẫn.
- Bé tự mở được một mini-game từ thế giới và quay về mà không lạc.
- Bé có lúc tự chọn đi hướng khác với gợi ý, và game vẫn vui vẻ.
- Bé có cơ hội nghe, quan sát, thao tác, không chỉ bấm đáp án.
- Không quảng cáo, mua hàng, link ngoài, đăng nhập.
- Phụ huynh kết thúc phiên dễ dàng.
