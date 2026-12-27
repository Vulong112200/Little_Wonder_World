# 04. Game Design

> Căn cứ: DEC-007 đến DEC-010. Nội dung từng khu ở [09](09_ADVENTURE_WORLD.md), từng trò ở [10](10_MINIGAMES.md).

## 1. Tổng quan

- **Thể loại:** phiêu lưu giáo dục nhẹ, có mini-game độc lập.
- **Phong cách:** minh họa 2D dễ thương, màu tươi/pastel, hình khối rõ, ít chi tiết nhiễu.
- **Trung tâm:** thế giới. Library là lối vào thứ hai, không phải Home.

## 2. Vòng lặp chơi chính

```mermaid
flowchart TD
  A["Nhìn quanh: khu có vài vật nổi bật"] --> B["Bé chạm"]
  B --> C["Nhân vật đi tới"]
  C --> D{"Chạm vào gì?"}
  D -->|"Chỗ trống"| A
  D -->|"Đồ vật"| E["Phản ứng nhỏ: âm thanh, chuyển động, tên gọi"]
  D -->|"NPC"| F["NPC nói một câu ngắn"]
  D -->|"Lối đi"| G["Sang khu khác"]
  D -->|"Hoạt động"| H["Lời mời: Chơi hoặc Để sau"]
  F --> H
  H -->|"Để sau"| A
  H -->|"Chơi"| I["Mini-game"]
  I --> J["Trở về đúng chỗ, thế giới thay đổi nhỏ"]
  E --> A
  G --> A
  J --> A
```

| Câu hỏi | Trả lời |
|---|---|
| Bé thấy gì? | Một khu vừa trọn màn hình, nhân vật của bé, một NPC, khoảng 5–9 thứ chạm được, trong đó tối đa 3 thứ đang "mời gọi" |
| Bé chạm được gì? | Mặt đất, đồ vật, NPC, lối đi, vật hoạt động. Thứ chạm được có viền sáng/nhún nhẹ, không chỉ khác màu |
| Sau khi chạm? | Phản hồi ngay tại điểm chạm (≤ 100 ms), nhân vật đi tới, rồi phản ứng |
| Báo kết quả ra sao? | Chuyển động + âm thanh + một câu ngắn; không chỉ bằng chữ |
| Làm gì tiếp? | Gợi ý nhẹ (mục 4). Không có cũng không sao: chạm gì cũng có phản hồi |
| Chọn thứ khác? | Chạm mục tiêu khác bất cứ lúc nào, kể cả đang đi; "Để sau" luôn có |

## 3. Quy tắc chạm và di chuyển

1. Chạm **chỗ trống**: nhân vật đi tới. Ngoài vùng đi được thì tới điểm gần nhất. Không có thông báo "không đi được".
2. Chạm **vật/NPC/lối đi**: đi tới điểm đứng đã định sẵn, sau đó tương tác.
3. Chạm mục tiêu mới khi đang đi: **đổi hướng ngay**, hủy ý định cũ, không xếp hàng.
4. Chạm lại đúng vật đang đi tới: đi nhanh hơn, không mở hai lần.
5. Quãng đi dài nhất trong một khu không quá khoảng 2 giây. Trẻ không phải chờ.
6. Vùng chạm lớn hơn hình vẽ; hai vùng chồng nhau thì ưu tiên vật có tâm gần ngón tay hơn.
7. Chạm bằng cả bàn tay: chỉ xử lý pointer đầu tiên, không báo lỗi.
8. Giảm chuyển động: nhân vật mờ dần và hiện ở đích thay vì đi bộ.
9. Mini-game, Library, tủ sticker, Parent Mode: **chạm trực tiếp**, không có nhân vật đi bộ.

## 4. Gợi ý nhẹ (light objectives)

- Tối đa **một** gợi ý tại một thời điểm, do NPC nói. Ví dụ: "Bác Gấu đang cần người đếm cà rốt đấy!"
- Không có danh sách nhiệm vụ, tiến độ %, dấu đỏ hay lời nhắc dồn dập.
- Bỏ qua không có hậu quả. Không nhắc lại quá một lần trong mỗi lần ghé khu.
- Bé không chạm khoảng 10 giây: một vật gần đó nhún nhẹ. Khoảng 20 giây: NPC gợi ý bằng lời một lần, rồi im lặng. *(Số giây là đề xuất, chỉnh sau playtest.)*

## 5. Màn hình

| Màn hình | Nội dung | Lối ra |
|---|---|---|
| Bắt đầu | Hình thế giới + một nút lớn. Cú chạm này cũng mở quyền phát âm thanh của trình duyệt | Thế giới |
| Thế giới | Khu hiện tại; góc: nghe lại, Thư viện, tạm dừng | |
| Lời mời hoạt động | Hình trò chơi, nút Chơi, nút Để sau, nghe lại | Chơi / về thế giới |
| Mini-game | Luật chung ở [10](10_MINIGAMES.md) | Kết thúc hoặc nút về |
| Thư viện | Thẻ trò lớn, nhóm theo lĩnh vực | Chơi / về thế giới |
| Tủ sticker | Bộ sưu tập; chạm sticker để nghe tên | Về thế giới |
| Tạm dừng | Tiếp tục, về thế giới | |
| Parent Mode | Cài đặt người lớn | Về thế giới |

Nút Back của Android: mini-game hoặc màn hình phụ → màn hình trước; ở thế giới → Tạm dừng, không thoát đột ngột; ở màn Bắt đầu → thoát app.

App xuống nền khi đang ở thế giới: quay lại thì thấy Tạm dừng **[GIẢ ĐỊNH]**, cùng cách với mini-game.

### Wireframe thế giới (landscape)

```text
+--------------------------------------------------------------+
| [Nghe lại]                          [Thư viện]  [Tạm dừng]   |
|                                                              |
|   <- lối đi         (NPC)            [vật hoạt động]         |
|                                                              |
|        [đồ vật]              (nhân vật)        [đồ vật]      |
|                                                  lối đi ->   |
+--------------------------------------------------------------+
```

## 6. Tiến trình (progression)

- **Không khóa** khu hoặc mini-game nào. Tiến trình là *thế giới sinh động hơn*, không phải *được phép đi tiếp*.
- Ba loại thay đổi: dấu ấn trong khu (giỏ cà rốt đầy), sticker, và câu thoại mới của NPC.
- Kết quả từ Library cũng tạo thay đổi trong thế giới, vì tiến độ dùng chung.
- Độ khó mini-game do Learning System chọn: xem [10 §4](10_MINIGAMES.md).

## 7. Phần thưởng

| Sự kiện | Phần thưởng |
|---|---|
| Lần đầu hoàn thành một trò ở một mức | Một sticker (tối đa 16 cho 4 trò × 4 mức) |
| Lần đầu hoàn thành một trò | Dấu ấn trong khu tương ứng |
| Lần đầu chạm một "điều bất ngờ" | Một sticker khám phá (2 mỗi khu, tổng 8) |
| Chơi lại | Lời khen và hiệu ứng, **không** thêm sticker |
| Thoát giữa chừng | Lời chào ấm áp, không mất gì |

Phần thưởng cố định và biết trước, không ngẫu nhiên; không thưởng theo ngày hay theo thời lượng. **Cấm:** loot box, vòng quay, tiền ảo, streak, leaderboard, countdown, mua hàng, "chỉ còn thiếu 1 nữa!".

## 8. Phản hồi

- **Khi đúng:** nói lại điều bé vừa làm: "Mình đếm đủ 3 củ cà rốt!" Hiệu ứng ngắn, âm lượng vừa.
- **Khi chưa đúng:** "Mình thử lại nhé." kèm gợi ý trực quan. Không buzzer, màn hình đỏ, trừ điểm.
- **Khi khám phá:** gọi tên và một chi tiết: "Ếch xanh nhảy tõm xuống ao!"

## 9. Parent Mode

- Mở bằng **giữ 3 giây** trên nút trong màn hình Tạm dừng, sau đó xác nhận bằng một câu đọc chữ ngắn dành cho người lớn. Không dùng phép toán. Đây là rào tránh chạm nhầm, **không phải** cơ chế bảo mật.
- Tính năng: âm lượng voice/music/SFX, giảm chuyển động, nhắc nghỉ, khóa mức độ khó, ẩn/hiện trò trong Library, hoạt động gần đây ở mức khái quát, kỹ năng bé đã làm quen kèm gợi ý chơi ngoài màn hình, xóa toàn bộ tiến độ (xác nhận hai bước).
- Nhắc nghỉ: nhân vật ngáp và rủ nghỉ sau khi bé xong việc đang làm. Không cắt ngang, không khóa máy. Mặc định 15 phút **[GIẢ ĐỊNH]**.
