# 09. Adventure World

> Căn cứ: DEC-008, DEC-009, DEC-012. **Tên khu, tên nhân vật và lời thoại là [GIẢ ĐỊNH]** (Q-04). ID là ổn định, không đổi khi đổi tên hiển thị.

## 1. Ý tưởng

Một ngôi làng nhỏ trong buổi sáng nhiều mây. Bạn thỏ của bé sống ở căn nhà giữa làng, quanh đó là vườn, xóm và bờ ao. Không có kẻ xấu, tai họa hay việc khẩn cấp; chỉ có hàng xóm dễ thương và những việc nhỏ cùng làm.

## 2. Bố cục

```mermaid
flowchart TD
  H["home-yard<br/>Sân Nhà Mây"] <--> C["carrot-garden<br/>Vườn Cà Rốt"]
  H <--> V["little-village<br/>Xóm Nhỏ"]
  H <--> P["pond-forest<br/>Bờ Ao và Rừng"]
```

- Mọi khu nối qua sân nhà: chỉ cần nhớ "về nhà" là không lạc.
- Mỗi khu **vừa một màn hình**. Chưa cần camera hay cuộn; thêm khi có khu thật sự cần.
- Mọi khu mở từ lần chơi đầu.
- Ranh giới là hàng rào, bụi cây, bờ nước vẽ sẵn trong cảnh. Chạm ra ngoài thì nhân vật đi tới mép gần nhất.

## 3. Nhân vật

| ID | Tên giả định | Vai trò |
|---|---|---|
| `player-rabbit` | Thỏ Mây | Nhân vật bé điều khiển |
| `npc-cat` | Mèo Mít | Bạn ở sân nhà; chào, gợi ý nơi hay |
| `npc-bear` | Bác Gấu | Làm vườn; mời đếm cà rốt |
| `npc-duck` | Cô Vịt | Ở xóm; hay quên đồ, nhờ tìm giúp |
| `npc-hedgehog` | Nhím Nâu | Xóm Nhỏ; thích vẽ, mời bé tô tranh |
| `npc-turtle` | Bạn Rùa | Bờ ao; kể về các con vật |

Mọi lời thoại do **một giọng nữ dẫn chuyện** đọc (DEC-004). Không đóng nhiều giọng ở bản đầu. NPC không buồn hoặc giận khi bé từ chối.

## 4. Đặc tả từng khu

Cột "Sticker" đánh dấu điều bất ngờ cho sticker khám phá.

### 4.1 `home-yard`: Sân Nhà Mây

| Object ID | Loại | Chạm vào thì | Sticker |
|---|---|---|---|
| `yard-puzzle-table` | activity → `jigsaw-puzzle` | Lời mời Ghép hình | |
| `npc-cat` | npc | Chào hoặc gợi ý một khu | |
| `yard-flower-pot` | prop | Hoa nở, gọi tên "bông hoa" | ✓ |
| `yard-house-door` | prop | Cửa mở, có tiếng cười khúc khích | ✓ |
| `yard-sticker-cabinet` | screen → tủ sticker | Mở bộ sưu tập | |
| `yard-library-sign` | screen → Thư viện | Mở Library | |
| `exit-to-carrot-garden`, `exit-to-little-village`, `exit-to-pond-forest` | exit | Sang khu | |

Dấu ấn: bức tranh ghép treo trên tường (`flag: yard-picture-hung`). Đây là khu nhiều vật nhất; tủ sticker và biển Thư viện đặt sát nhà, tách khỏi vùng khám phá, để bé không bị rối. Nếu playtest thấy rối, bỏ biển Thư viện trước vì đã có nút ở góc.

### 4.2 `carrot-garden`: Vườn Cà Rốt

| Object ID | Loại | Chạm vào thì | Sticker |
|---|---|---|---|
| `garden-carrot-patch` | activity → `count-carrots` | Lời mời Đếm cà rốt | |
| `npc-bear` | npc | Kể về vườn, có thể mời chơi | |
| `garden-watering-can` | prop | Tưới nước, mầm cây vươn lên | ✓ |
| `garden-butterfly` | prop | Bướm bay sang bông khác | ✓ |
| `exit-to-home-yard` | exit | Về sân nhà | |

Dấu ấn: giỏ cà rốt đầy (`flag: garden-basket-full`).

### 4.3 `little-village`: Xóm Nhỏ

| Object ID | Loại | Chạm vào thì | Sticker |
|---|---|---|---|
| `village-lost-basket` | activity → `find-objects` | Lời mời Tìm đồ vật | |
| `npc-duck` | npc | Nhờ tìm đồ | |
| `village-easel` | activity → `art-corner` | Lời mời Góc tô màu | |
| `npc-hedgehog` | npc | Rủ bé tô tranh | |
| `village-doorbell` | prop | Chuông kêu, có bạn vẫy tay ở cửa sổ | ✓ |
| `village-mailbox` | prop | Lá thư bay ra rồi chui vào | ✓ |
| `exit-to-home-yard` | exit | Về sân nhà | |

Dấu ấn: đồ của Cô Vịt xếp gọn (`flag: village-basket-tidy`); tranh treo ở nhà hồng (`flag: village-painting-hung`).

### 4.4 `pond-forest`: Bờ Ao và Rừng

| Object ID | Loại | Chạm vào thì | Sticker |
|---|---|---|---|
| `pond-animal-sign` | activity → `animal-homes` | Lời mời Nhà của động vật | |
| `npc-turtle` | npc | Kể một điều về con vật | |
| `pond-frog` | prop | Ếch nhảy xuống nước | ✓ |
| `forest-bush` | prop | Nhím ló đầu ra | ✓ |
| `exit-to-home-yard` | exit | Về sân nhà | |

Dấu ấn: các con vật xuất hiện trong khu (`flag: pond-animals-home`).

## 5. Khám phá

- Dấu ấn lớn dần: ngoài dấu ấn lần đầu xong trò, mỗi khu có thêm một hình khi xong mức vừa và một hình khi xong mức khó.

- Vật chưa chạm có chuyển động mời gọi nhẹ hơn; đã chạm vẫn phản ứng, không "hết tác dụng".
- Mỗi `prop` có 2–3 phản ứng, phản ứng sau thêm một điều thú vị ("Hồi còn bé, bướm là một chú sâu đấy"), thay phiên **theo thứ tự**, không ngẫu nhiên, để bé đoán được.
- Hoạt động được phát hiện bằng ba cách: thấy vật nhún, NPC mời, hoặc tự chạm.

## 6. Đi vào và ra khỏi mini-game

1. Bé chạm vật hoạt động, hoặc nhận lời NPC. NPC cũng trỏ tới cùng vật hoạt động đó.
2. Nhân vật đi tới, hiện Lời mời. "Để sau" → ở lại đúng chỗ.
3. "Chơi" → thế giới tạm dừng, mini-game chiếm toàn màn hình.
4. Kết thúc hoặc thoát → về **đúng khu, đúng vị trí**, nhân vật đứng cạnh vật hoạt động.
5. Hoàn thành: dấu ấn xuất hiện, NPC nói một câu. Thoát sớm: một câu chào, không hỏi lý do.

## 7. Lần chơi đầu tiên

1. Màn hình Bắt đầu, bé chạm nút lớn.
2. Sân nhà hiện ra. Giọng dẫn: "Chào con! Chạm vào đâu, Thỏ Mây sẽ đi tới đó."
3. Một bàn tay mờ minh họa chạm lên bãi cỏ. Biến mất ngay khi bé chạm bất cứ đâu.
4. Mèo Mít: "Vườn Cà Rốt vui lắm, mình qua chơi không?" Sau đó bé tự do.

Không có tutorial bắt buộc.

## 8. Dữ liệu một khu

Schema ở [05 §5](05_TECHNICAL_SPEC.md). Tọa độ theo khung cảnh **1600 × 900**; vùng đi được là **đa giác lồi**; mỗi vật có `standAt`.

Hình (`assetId`) là SVG trong `src/ui/art/`. NPC nói xong thì bong bóng thoại có nút **Chơi**: chạm vào là nhân vật đi tới vật hoạt động của NPC đó.

## 9. Kiểm chứng trước khi mở rộng

Phase 2 chỉ làm `home-yard` + `carrot-garden`, dùng hình tạm. Chỉ làm tiếp hai khu còn lại khi qua gate Phase 2 ([06](06_ROADMAP_AND_ACCEPTANCE.md)).
