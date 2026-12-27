# 10. Mini-games

> Căn cứ: DEC-010, DEC-013. Interface kỹ thuật: [05 §6](05_TECHNICAL_SPEC.md).

Mini-game là hoạt động bổ trợ **độc lập** trong sản phẩm mà Adventure là chính. Mỗi trò có một implementation, hai lối vào.

## 1. Vòng đời chuẩn

```mermaid
stateDiagram-v2
  [*] --> Registered: registry nạp lúc build
  Registered --> Launching: Adventure hoặc Library gọi launch
  Launching --> Playing: nạp code, content, asset
  Launching --> Failed: lỗi nạp
  Playing --> Paused: tạm dừng hoặc app xuống nền
  Paused --> Playing
  Playing --> Finished: đủ số lượt
  Playing --> Exited: về
  Paused --> Exited: về
  Finished --> Reported: MiniGameResult completed
  Exited --> Reported: MiniGameResult exited
  Reported --> CallerResumed: lưu tiến độ, phần thưởng, dọn dẹp
  Failed --> CallerResumed: lời xin lỗi nhẹ nhàng
  CallerResumed --> [*]
```

| Bước | Ai làm |
|---|---|
| Register, Discover | Registry (danh sách tĩnh); Library và World Content tra theo `gameId` |
| Launch | Session host tạo `sessionId`, giữ `LaunchSource`, hỏi Learning System mức độ |
| Initialize, Play | Runtime + trò chơi |
| Complete/Exit, Result | Trò chơi báo số lượt và mức hỗ trợ; Runtime tạo `MiniGameResult` |
| Persist | Session host → Progress → Rewards → Persistence |
| Resume | Session host trả về đúng nơi gọi |

## 2. Luật chung

- Lời mời đã giới thiệu trò, nên chạm **Chơi** là vào thẳng lượt đầu; "Chơi lại" cũng vậy.
- Lần chơi đầu: đọc câu hướng dẫn, và một bàn tay chỉ từng việc cần làm ở lượt đầu. Bàn tay cũng hiện khi bé cần giúp nhiều. Bé luôn là người chạm.
- Một mục tiêu mỗi lượt; 2–3 lựa chọn ở mức đầu.
- Nhân vật của khu đứng trong màn chơi, trên nền cảnh vẽ nhạt, dù mở từ Thư viện.
- Luôn có: nghe lại, tạm dừng, về. Không timer, mạng, điểm.
- Chỉ cần chạm. Kéo-thả là cách phụ: *chạm vật → chạm đích* luôn tương đương.
- Màn kết thúc: thành quả trực quan, nút **Chơi lại** và nút về ("Về làng" hoặc "Về thư viện"; Runtime đặt nhãn, trò chơi không biết nơi gọi).
- "Chơi lại" là phiên mới với `sessionId` mới; kết quả phiên trước đã được lưu.
- Hướng dẫn theo thang: đọc lại → làm nổi bật → làm mẫu cùng bé. Không bao giờ tự chọn đáp án khi bé chưa thử.

**Mức hỗ trợ** (`support`), ghi cho từng lượt:

| Giá trị | Nghĩa |
|---|---|
| `none` | Đúng ngay, hoặc chỉ nghe lại đề |
| `some` | Chưa đúng 1–2 lần, hoặc đã phải làm nổi bật đáp án vì bé dừng lâu |
| `much` | Chưa đúng từ 3 lần |

Cả phiên: có lượt `much` thì là `much`. Cứ bốn lượt được bỏ qua một lượt `some`, để lỡ tay không chặn bé; phiên dưới bốn lượt thì không bỏ qua. Nhờ vậy bé chỉ chạm đoán gần như không lên mức (P8-01).

Gợi ý *hiển thị* đi sau một nhịp: lần chưa đúng đầu tiên chỉ nói nhẹ nhàng, lần hai làm nổi bật, lần ba làm mẫu.

Đây là thông tin để chọn độ khó, **không phải điểm** và không hiển thị cho bé.

## 3. Đặc tả năm trò

Chung cho cả bốn: tuổi 4 (mở rộng tới 6); mở từ Library bằng thẻ trong nhóm lĩnh vực; accessibility theo [12](12_UX_AUDIO_AND_ASSETS.md); kết quả là `MiniGameResult`.

### 3.1 `count-carrots`: Đếm cà rốt

| | |
|---|---|
| Lĩnh vực / kỹ năng | Toán: `math.count-1-5`, `math.one-to-one`, `math.number-symbol` |
| Mở từ Adventure | `carrot-garden` / `garden-carrot-patch` |
| Tương tác | Chạm từng củ, củ bay vào giỏ, giọng đọc đếm "một… hai… ba" |
| Hướng dẫn | "Mình cùng nhổ cà rốt nhé. Chạm vào từng củ nào!" |
| Intro | 1–3 củ, chỉ đếm. 3 lượt |
| Easy | 1–5 củ, sau đó chọn thẻ số trong 2 thẻ. Thẻ có chấm tròn kèm chữ số. 4 lượt |
| Medium | "Lấy cho bác 4 củ": tự dừng đúng số lượng (1–5) rồi chạm giỏ. 4 lượt |
| Hard | 5 lượt: đếm 6–10 rồi chọn 1 trong 3 thẻ; bên nào nhiều hơn; giỏ có sẵn, nhổ thêm 1–3 củ và đếm tiếp; bên nào ít hơn; cho bác 1–3 củ rồi xem còn lại mấy |
| Đúng | "Mình đếm đủ 3 củ cà rốt!" |
| Chưa đúng | "Cùng đếm lại từng củ nào." Các củ sáng lên lần lượt; lấy thừa thì chạm củ trong giỏ để trả lại |
| Hoàn thành | Đủ số lượt |

Thêm, bớt luôn làm bằng vật, không hiện phép tính. Chạm lại củ đã đếm **không** tăng số đếm.

### 3.2 `find-objects`: Tìm đồ vật

| | |
|---|---|
| Lĩnh vực / kỹ năng | Tiếng Việt: `vi.vocab-objects`, `vi.listen-follow` |
| Mở từ Adventure | `little-village` / `village-lost-basket` |
| Tương tác | Nghe tên hoặc mô tả, chạm đúng đồ vật |
| Hướng dẫn | "Con tìm giúp cô quả bóng nhé!" |
| Intro | 2 vật khác hẳn nhau, gọi tên. 4 lượt |
| Easy | 3 vật, gọi tên. 5 lượt |
| Medium | 3 vật, có thuộc tính: "quả bóng màu đỏ". Nói rõ "xanh dương", không nói "xanh". Vật phân biệt được cả bằng hình/hoa văn. 5 lượt |
| Hard | Trong phòng của Cô Vịt, hai món giống nhau ở hai chỗ: "Con tìm giúp cô quả bóng nhé! Con nhìn ở dưới cái bàn nhé." Trên, dưới, trong, bên cạnh. 4 lượt |
| Đúng | "Đúng là quả bóng rồi!" |
| Chưa đúng | "Đây là cái ô. Mình tìm quả bóng nhé." Luôn gọi tên vật bé đã chạm: chạm nào cũng học được từ |
| Hoàn thành | Đủ số lượt |

Nội dung theo chủ đề: đồ dùng, thức ăn, con vật, phương tiện, thiên nhiên; 34 vật. Tránh từ khác nhau theo vùng miền cho tới khi chốt Q-03 (ô/dù, bát/chén).

### 3.3 `jigsaw-puzzle`: Ghép hình

| | |
|---|---|
| Lĩnh vực / kỹ năng | Logic: `logic.shapes`, `logic.part-whole`, `logic.spatial` |
| Mở từ Adventure | `home-yard` / `yard-puzzle-table` |
| Tương tác | Chạm mảnh (nhấc lên) → chạm chỗ trống. Kéo là cách phụ |
| Hướng dẫn | "Hình này vừa với chỗ nào nhỉ?" Nhấc hình cơ bản lên là nghe tên: "Hình tam giác" |
| Intro | Hình tròn/vuông/tam giác vào bóng, 2–3 bóng. 3 lượt |
| Easy | Tranh 2–3 mảnh lớn, có hình mẫu mờ bên dưới. 3 lượt |
| Medium | Tranh 4 mảnh (2×2), hình mẫu để bên cạnh. 2 lượt |
| Hard | Ba mẫu lặp (AB, AAB, ABC): chọn hình đến tiếp theo; chưa đúng thì cùng đọc lại cả dãy. Rồi một tranh 6 mảnh (3×2) |
| Đúng | Mảnh hít vào chỗ: "Hình tròn! Vừa khít rồi!" Xong tranh: "Mình ghép được ngôi nhà rồi. Đẹp quá!" |
| Chưa đúng | Mảnh nhẹ nhàng về khay: "Chỗ này là hình vuông. Mình thử chỗ khác nhé." Sau đó chỗ đúng sáng nhẹ |
| Hoàn thành | Đủ số lượt; tranh hoàn chỉnh chuyển động một chút |

Không yêu cầu xoay mảnh.

### 3.4 `animal-homes`: Nhà của động vật

| | |
|---|---|
| Lĩnh vực / kỹ năng | Khám phá: `discovery.animals`, `discovery.habitats` |
| Mở từ Adventure | `pond-forest` / `pond-animal-sign` |
| Tương tác | Chạm con vật → chạm nơi ở. Kéo là cách phụ |
| Hướng dẫn | "Bạn cá sống ở đâu nhỉ?" |
| Intro | 1 con vật, 2 nơi khác hẳn (nước / trên cây). 3 lượt |
| Easy | 1 con vật, 3 nơi. 4 lượt |
| Medium | 3 con vật, 3 nơi trên cùng màn hình. 2 lượt |
| Hard | Các bạn ăn gì: ba lượt 1 con vật và 4 món, một lượt 3 con vật và 3 món |
| Đúng | "Cá bơi dưới nước. Bạn ấy về nhà rồi!" |
| Chưa đúng | "Đây là tổ ong. Bạn cá cần có nước để bơi." Nêu điều con vật cần, không nói luôn đáp án |
| Hoàn thành | Đủ số lượt |

**Độ chính xác:** chỉ dùng cặp rõ ràng trong ngữ cảnh đang hiển thị. Con vật sống được nhiều nơi (ếch, rùa, vịt) phải chấp nhận mọi đáp án đúng, hoặc không đưa vào. Mỗi cặp cần người rà soát (Q-06).

### 3.5 `art-corner`: Góc tô màu (DEC-020)

| | |
|---|---|
| Lĩnh vực / kỹ năng | Sáng tạo: `creativity.colors`, `creativity.choice`; từ Medium thêm `creativity.compose` |
| Mở từ Adventure | `little-village` / `village-easel` |
| Tương tác | Chọn 1 trong 3 tranh → chạm màu → chạm vùng để tô, tô lại tùy ý. Chạm hình dán → chạm tranh để dán; chạm lại hình đã dán để gỡ |
| Hướng dẫn | "Con chọn màu, rồi chạm vào tranh nhé!" |
| Intro | Tranh 3–4 vùng lớn, 4 màu |
| Easy | Tranh 5–6 vùng, 6 màu |
| Medium | Tranh có nền, 8 màu, 4 hình dán |
| Hard | Cảnh trống (đồng cỏ, bãi biển, trời đêm), 8 màu, 8 hình dán: bé tự dựng cảnh |
| Đúng / chưa đúng | Không có. Cá tím, trời hồng đều được |
| Hoàn thành | Bé tự bấm **Xong** (chỉ hiện khi đã tô hoặc dán). Tranh được đóng khung, cùng đọc tên các màu đã dùng |

Vì không có đúng sai, mọi lượt báo `support: none` và mức tăng dần theo số lần chơi.

## 4. Độ khó [ĐỀ XUẤT KỸ THUẬT]

Learning System chọn mức khi launch:

1. Mặc định `intro`. Thứ tự: `intro`, `easy`, `medium`, `hard`.
2. **Lên** một mức sau 3 phiên hoàn thành *liên tiếp* ở mức đó với `support: none`.
3. **Xuống** một mức sau 2 phiên hoàn thành liên tiếp với `support: much`.
4. Phiên `exited` không ảnh hưởng.
5. Phụ huynh khóa mức thì dùng mức đó.

Đổi mức không thông báo "lên cấp/xuống cấp". Không dùng thời gian hoàn thành. Hai lối vào dùng cùng luật này.

## 5. Thư viện (Library)

- Thẻ lớn có hình, chạm là đọc tên và mở Lời mời. Nhóm: Tiếng Việt, Toán, Logic, Khám phá, Sáng tạo; ẩn nhóm trống.
- Chỉ hiện dấu "đã chơi" bằng sticker đã nhận; không %, không sao, không khóa.
- Luôn có nút "Về làng".
- Library không phải màn hình khởi động.

## 6. Mở rộng

Tiếng Anh (nghe từ, chọn hình) và hoạt động âm thanh ở backlog. Thêm trò mới theo công thức ở [07 §4](07_CLAUDE_CODE_GUIDE.md). Trò mới phải có lối vào từ cả Adventure lẫn Library.
