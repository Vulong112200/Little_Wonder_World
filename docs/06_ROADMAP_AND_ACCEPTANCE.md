# 06. Roadmap & Acceptance

> Nơi duy nhất theo dõi trạng thái. Không ghi ngày dự kiến: chưa đủ thông tin về thời gian và nguồn lực.

## Trạng thái

- **Phase hiện tại:** code đã tới hết Phase 5 theo DEC-016 và Phase 8 tới P8-11 theo DEC-019; gate từ Phase 0 vẫn mở. P0-05 chờ duyệt tài liệu; P1-08 chờ thử APK ở chế độ máy bay (DEC-018).
- **Task kế tiếp:** mọi việc còn lại cần người: nghe duyệt từng câu (Q-06, P6-03), duyệt hình (Q-04), bé chơi thử (P2-10, P8-12), và kiểm tra tay trên tablet (P1-08, P7-01).
- **Code:** bốn khu, năm mini-game (bốn mức), Thư viện, tiến độ, sticker, Parent Mode, nhắc nghỉ, giọng nữ tổng hợp đọc mọi câu (đã duyệt giọng, chưa duyệt từng câu) kèm phụ đề, APK bọc web (DEC-018). Hình là SVG tự vẽ, đang coi là hình tạm.
- **Cập nhật:** 2026-12-27

Ký hiệu: `[ ]` chưa làm · `[x]` xong · 🔐 cần chủ dự án duyệt trước khi làm · 📱 cần tablet thật.

## Phụ thuộc

```mermaid
flowchart LR
  P0["0 Audit"] --> P1["1 Foundation"]
  P1 --> P2["2 Adventure prototype"]
  P2 -->|"gate trên tablet"| P3["3 Runtime + Đếm cà rốt"]
  P3 --> P4["4 Ba trò + hai khu"]
  P4 --> P5["5 Học tập, tiến độ, phần thưởng"]
  P5 --> P6["6 Nội dung và hoàn thiện"]
  P6 --> P7["7 Đóng gói, chất lượng"]
```

Khác với thứ tự gợi ý ban đầu, vì phụ thuộc thực tế:
- **Thử cài trên tablet ở Phase 1**, vì cách cài (DEC-018) có thể đổi kiến trúc đóng gói.
- **Đếm cà rốt ở Phase 3**, vì runtime chỉ được chứng minh khi có một trò thật chạy từ hai lối vào.
- Lưu cơ bản có từ Phase 1; Phase 5 hoàn thiện luật chứ không làm lại.

## Definition of Done chung

Áp dụng cho mọi task và phase:
1. Đúng tiêu chí của task; không vượt phạm vi.
2. `typecheck`, `lint`, `test`, `build` sạch (từ Phase 1), kết quả được báo đúng thực tế.
3. Logic quan trọng có test.
4. Không vi phạm Decision Log, ranh giới module, luật offline và an toàn trẻ em.
5. Tài liệu liên quan được cập nhật cùng thay đổi; task được tick ở đây.
6. Phase: toàn bộ tiêu chí đạt và chủ dự án đồng ý qua gate.

---

## Phase 0: Repository & Specification Audit

**Mục tiêu:** một bộ tài liệu nhất quán, kiến trúc được duyệt.
**Đầu ra:** `docs/`, `CLAUDE.md`, `.claude/`. **Phụ thuộc:** không.

- [x] P0-01 Khảo sát repo và hai bộ tài liệu cũ
- [x] P0-02 Chuyển sang Hybrid Adventure, lưu trữ bản cũ
- [x] P0-03 Đặc tả kiến trúc, dữ liệu, thế giới, mini-game
- [x] P0-04 Cấu hình Claude Code, git
- [ ] P0-05 🔐 Chủ dự án duyệt tài liệu; trả lời Q-01, Q-02

**Rủi ro:** giả định bị hiểu thành yêu cầu → gắn nhãn, liệt kê câu hỏi mở.
**Kiểm thử:** đối chiếu [14 Traceability](14_TRACEABILITY.md), quét mâu thuẫn, kiểm tra link.
**Tiêu chí:** không tài liệu có hiệu lực nào trái DEC-007 đến DEC-010; mọi yêu cầu đã chốt có trong ma trận.
**DoD:** chủ dự án duyệt.

## Phase 1: Foundation

**Mục tiêu:** khung app chạy được, cài được trên tablet, lưu được.
**Đầu ra:** app có màn Bắt đầu và cảnh trống, offline.
**Phụ thuộc:** P0-05.

- [x] P1-01 🔐 Khởi tạo Vite + React + TypeScript strict, ESLint, Vitest. *Danh sách package được duyệt trước khi cài*
- [x] P1-02 Ranh giới import bằng ESLint, script kiểm tra
- [x] P1-03 Shell: điều hướng, error boundary, nút Back, xuống nền/quay lại
- [x] P1-04 Viewport landscape/portrait, khung 1600 × 900
- [x] P1-05 Token và `BigButton`, `IconButton`, `Card`, `ScreenFrame`
- [x] P1-06 `persistence`: load/save/backup/validate/migrate + test
- [x] P1-07 `audio`: speak, replay, SFX, music, ba âm lượng, tạm dừng + test
- [ ] P1-08 🔐📱 Đóng gói: APK bọc web, CSP; cài và chạy ở chế độ máy bay (theo DEC-018). *APK đã build và chạy được trên Tab A7; còn chờ thử ở chế độ máy bay và sau khi khởi động lại máy*
- [x] P1-09 Khung Parent Mode: vào bằng giữ 3 giây, âm lượng, reset

**Rủi ro:** trình duyệt chặn audio trước cú chạm đầu; hệ thống xóa storage.
**Kiểm thử:** unit cho persistence và audio; kiểm tra tay trên tablet.
**Tiêu chí:**
- App cài và mở được khi máy bay trên tablet thật.
- Đổi âm lượng, đóng mở lại vẫn còn; save hỏng vẫn vào được app.
- Không màn hình nào vỡ khi xoay.

## Phase 2: Adventure Prototype

**Mục tiêu:** chứng minh chạm-để-đi vui, dễ hiểu và mượt.
**Đầu ra:** `home-yard` + `carrot-garden` với hình tạm; ADR-0001 có số đo.
**Phụ thuộc:** Phase 1, Q-01.

- [x] P2-01 `contracts` và content hai khu + test content
- [x] P2-02 `geometry` (điểm gần nhất, kiểm tra lồi) + test
- [x] P2-03 `movement`: bắt đầu, vị trí theo thời gian, đổi hướng + test
- [x] P2-04 Reducer thế giới: intent, effect, tương tác khi tới + test
- [x] P2-05 View: cảnh SVG, nhân vật, vật, vùng chạm; animation ngoài React
- [x] P2-06 NPC, bong bóng thoại, phản ứng của vật
- [x] P2-07 Lối đi và chuyển khu, giữ vị trí
- [x] P2-08 Hướng dẫn lần đầu, gợi ý nhẹ, giảm chuyển động
- [x] P2-09 🔐📱 Cảnh đo 15 vật, đo theo ADR-0001, ghi kết luận *(chốt ngưỡng trước khi đo). Đạt đủ ngưỡng trong APK, là bản bé dùng; kết luận ở ADR-0001*
- [ ] P2-10 🔐📱 Bé chơi thử có người lớn

**Rủi ro:** SVG nặng; bé không hiểu chạm-để-đi; chờ nhân vật đi quá lâu.
**Kiểm thử:** unit domain; E2E luồng 4; đo trên thiết bị; chơi thử.
**Tiêu chí (GATE):**
- Đạt ngưỡng ADR-0001, hoặc có DEC mới về renderer.
- Domain không import React/DOM; profiler xác nhận không render React theo frame khi đi.
- Đi giữa hai khu, chạm mọi vật, đổi hướng giữa đường đều đúng.
- Người quan sát thấy bé tự di chuyển được sau lời hướng dẫn đầu.

Lời mời hoạt động ở phase này mở một màn "sắp có" tạm; Phase 3 thay bằng Runtime.

## Phase 3: Mini-game Runtime

**Mục tiêu:** một contract, hai lối vào, chứng minh bằng một trò thật.
**Đầu ra:** Runtime, session host, Library, Đếm cà rốt.
**Phụ thuộc:** gate Phase 2.

- [x] P3-01 Registry, `MiniGameDefinition`, nạp lười
- [x] P3-02 Vòng đời + `MiniGameFrame`: intro, nghe lại, tạm dừng, về, kết thúc
- [x] P3-03 Session host: `LaunchSource`, một phiên, tạo kết quả, chống ghi trùng + test
- [x] P3-04 `progress.applyResult` cơ bản và lưu
- [x] P3-05 Bộ contract test cho mọi trò
- [x] P3-06 `count-carrots` ba mức + test luật
- [x] P3-07 Mở từ Adventure và quay về; dấu ấn giỏ cà rốt
- [x] P3-08 Library: nhóm, thẻ, mở, quay về

**Rủi ro:** runtime quá tổng quát; trò rò rỉ phụ thuộc vào Adventure.
**Kiểm thử:** contract test; E2E luồng 1, 2, 3, 5, 9.
**Tiêu chí:**
- Cùng component trò chạy từ hai lối vào; mỗi nơi quay về đúng chỗ.
- Trò không import `adventure`, `progress`, `rewards`, `persistence`.
- Báo kết quả hai lần chỉ lưu một lần; trò crash vẫn về được nơi gọi.

## Phase 4: Initial Mini-games

**Mục tiêu:** đủ bốn trò và bốn khu trên cùng runtime.
**Đầu ra:** ba trò còn lại, `little-village`, `pond-forest`.
**Phụ thuộc:** Phase 3.

- [x] P4-01 `little-village` (content + hình tạm)
- [x] P4-02 `find-objects`
- [x] P4-03 `jigsaw-puzzle`: intro bóng hình; easy, medium ghép tranh
- [x] P4-04 `pond-forest`
- [x] P4-05 `animal-homes`, hỗ trợ nhiều đáp án đúng
- [ ] P4-06 🔐 Rà soát đáp án và câu thoại (Q-06)

**Rủi ro:** mỗi trò một kiểu UX; sai kiến thức tự nhiên; từ vựng vùng miền.
**Kiểm thử:** contract test chạy cho cả bốn; test luật từng trò; test content.
**Tiêu chí:**
- Thêm khu và trò **không phải sửa** `adventure/domain` và `minigames/runtime`. Nếu phải sửa, giải thích lý do.
- Cả bốn trò mở được từ hai lối vào và chơi hết chỉ bằng chạm.

## Phase 5: Learning, Progress & Rewards

**Mục tiêu:** thế giới ghi nhớ và lớn lên cùng bé.
**Đầu ra:** độ khó, sticker, dấu ấn, tủ sticker, Parent Mode đầy đủ.
**Phụ thuộc:** Phase 4.

- [x] P5-01 Trạng thái kỹ năng + test
- [x] P5-02 `pickLevel` và khóa mức + test
- [x] P5-03 Luật phần thưởng, chống trùng + test
- [x] P5-04 Tủ sticker, sticker khám phá
- [x] P5-05 Dấu ấn và câu thoại theo tiến trình ở bốn khu
- [x] P5-06 Parent Mode: hoạt động gần đây, ẩn trò, khóa mức, nhắc nghỉ
- [x] P5-07 Migration save nếu cấu trúc đổi. *Cấu trúc không đổi, vẫn version 1; cơ chế migrate đã có test*

**Rủi ro:** phần thưởng thành áp lực; số liệu bị hiểu là đánh giá trẻ.
**Kiểm thử:** unit `applyResult`; E2E luồng 2, 6, 7.
**Tiêu chí:**
- Kết quả từ hai lối vào cho tiến độ và phần thưởng giống hệt nhau.
- Chơi lại không thêm sticker; thoát không mất gì.
- Không nơi nào hiện điểm, % hoặc nhận xét năng lực.

## Phase 6: Content & Experience Polish

**Mục tiêu:** từ prototype thành thế giới bé yêu thích.
**Đầu ra:** hình, giọng, âm thanh chính thức.
**Phụ thuộc:** Phase 5, Q-03, Q-04, Q-06.

- [x] P6-01 🔐 Chọn giọng nữ; nghe thử trên tablet. *Piper vais1000, chủ dự án duyệt 2026-12-27 (Q-03)*
- [ ] P6-02 🔐 Duyệt character sheet và một cảnh mẫu
- [ ] P6-03 Thu, xử lý toàn bộ câu thoại. *Đã tạo và gắn đủ file; còn nghe duyệt từng câu (Q-06)*
- [ ] P6-04 Hình chính thức bốn khu, nhân vật, bốn trò
- [ ] P6-05 SFX, nhạc, animation
- [x] P6-06 Rà soát accessibility theo [12 §4](12_UX_AUDIO_AND_ASSETS.md). *Đạt với hình tạm; chưa thử TalkBack. Đổi hình chính thức ở P6-04 thì xem lại tương phản*
- [ ] P6-07 🔐 Rà soát nội dung, license
- [ ] P6-08 📱 Chơi thử lần hai, chỉnh sửa

**Rủi ro:** asset không đồng nhất, giọng sai phát âm, kích thích quá mức, vượt ngân sách dung lượng.
**Kiểm thử:** nghe toàn bộ câu thoại đối chiếu chữ; đo lại hiệu năng.
**Tiêu chí:** không còn `placeholder`; mọi asset có license và người rà soát; vẫn đạt ngưỡng ADR-0001 và ≤ 60 MB.

## Phase 7: Android Packaging & Quality

**Mục tiêu:** bản đủ tin cậy để bé dùng hằng ngày.
**Đầu ra:** bản phát hành và hướng dẫn cài.
**Phụ thuộc:** Phase 6.

- [ ] P7-01 📱 Chạy hết danh sách thiết bị ở [13 §5](13_SAFETY_AND_TESTING.md)
- [ ] P7-02 📱 Thử cập nhật phiên bản và migration. *Cài đè bản phát hành giữ nguyên toàn bộ save. Chưa có schema 2 nên migration mới có unit test*
- [ ] P7-03 📱 Thử phục hồi: save hỏng, hết chỗ, tắt giữa lúc ghi. *Save hỏng và force-stop đã đạt trên bản APK; tắt quanh lúc đang ghi 6 lần cũng đạt; còn hết chỗ*
- [x] P7-04 Kiểm tra riêng tư: tab Network, CSP, quyền. *APK không có quyền nào kể cả Internet; không tải gì ngoài app*
- [x] P7-05 Hướng dẫn cài, cập nhật, ghim ứng dụng cho phụ huynh: [16](16_PARENT_GUIDE.md). *Chưa có phụ huynh nào làm thử theo*
- [ ] P7-06 🔐 Duyệt phát hành

**Rủi ro:** mất khóa ký nên không cập nhật được; gỡ app làm mất tiến độ.
**Kiểm thử:** toàn bộ E2E + thiết bị.
**Tiêu chí:** tiêu chí tổng thể bên dưới đạt trên tablet mục tiêu.

## Phase 8: Chất lượng dạy học (DEC-019)

**Mục tiêu:** bé 4-6 tuổi thật sự học được điều trò chơi muốn dạy.
**Phụ thuộc:** code Phase 5. Giọng đọc làm ở P6-01, P6-03.

Đợt 1, sửa cách dạy của bốn trò:
- [x] P8-01 Chạm đoán không được tính là tự làm được
- [x] P8-02 Chỉ ghi kỹ năng thật sự có ở mức vừa chơi
- [x] P8-03 Lượt sau chờ đọc xong lời khen
- [x] P8-04 Từ lời mời vào thẳng trò, bỏ màn giới thiệu thứ hai
- [x] P8-05 Làm mẫu bằng bàn tay ở lần đầu và khi bé cần giúp nhiều
- [x] P8-06 Gọi tên hình và tranh, giải thích khi chưa đúng, bỏ chữ mơ hồ
- [x] P8-07 Nhân vật và cảnh của khu có mặt trong trò

Đợt 3, chiều sâu:
- [x] P8-08 Mức `hard`, save version 2 và migration
- [x] P8-09 Nội dung mới cho bốn trò
- [x] P8-10 Thế giới phản ứng phong phú hơn; chạm sticker nghe tên
- [x] P8-11 Phụ huynh xem kỹ năng và gợi ý chơi ngoài màn hình
- [ ] P8-12 📱 Bé chơi thử có người lớn, rồi mới chọn trò mở rộng

Đợt 4, mở rộng, duyệt từng trò:
- [x] P8-13 Góc tô màu (DEC-020)

**Kiểm thử:** mô phỏng bé chạm đoán; E2E mọi mức; chụp màn hình ngang và dọc.
**Tiêu chí:** bé tự chơi xong một trò không cần đọc hộ, nói lại được một điều vừa học, làm sai vẫn thoải mái thử tiếp.

---

## Tiêu chí nghiệm thu tổng thể

| ID | Tiêu chí |
|---|---|
| AC-01 | Mở app, sau màn Bắt đầu là thế giới, không phải danh sách trò |
| AC-02 | Vào được mọi khu, theo thứ tự bất kỳ, từ lần chơi đầu |
| AC-03 | Bỏ qua mọi gợi ý vẫn chơi tiếp bình thường |
| AC-04 | Dùng được toàn bộ app chỉ bằng chạm một ngón (vào Parent Mode cần giữ) |
| AC-05 | Mọi trò mở được từ thế giới và Library, cùng implementation |
| AC-06 | Kết thúc hoặc thoát trò thì về đúng nơi gọi |
| AC-07 | Không cần biết đọc để chơi; mọi chỉ dẫn có giọng nữ tiếng Việt và nghe lại được |
| AC-08 | Không timer, mạng, điểm, buzzer, phạt |
| AC-09 | Chạy trọn vẹn ở chế độ máy bay sau khi cài |
| AC-10 | Tiến độ còn sau reload và cập nhật; phục hồi được từ backup; reset sạch |
| AC-11 | Không tài khoản, backend, quảng cáo, tracker, link ngoài, quyền nhạy cảm |
| AC-12 | Đạt ngưỡng hiệu năng ADR-0001 trên tablet mục tiêu |
| AC-13 | Phần thưởng cố định, không trùng, không theo ngày hoặc thời lượng |
| AC-14 | Nội dung, phát âm, license đã được rà soát |
| AC-15 | Thêm một khu hoặc một trò không phải sửa lõi |
| AC-16 | Nội dung bốn trò đầu ở mức phù hợp trẻ 4 tuổi; roadmap theo dõi sáu lĩnh vực |

## Rủi ro chính

| Rủi ro | Giảm thiểu |
|---|---|
| Trượt về thư viện mini-game | DEC-007, AC-01, Phase 2 trước Phase 3 |
| Thế giới thành menu có hình | Prop phản ứng, NPC, dấu ấn; chơi thử ở gate 2 |
| DOM/SVG không đủ mượt | Đo sớm, ranh giới view/domain, ADR-0001 |
| APK không cài/offline được như mong muốn | P1-08 trước khi xây nội dung |
| Giọng và hình là nút thắt | Hình tạm tới Phase 5, chốt Q-03, Q-04 sớm |
| Phạm vi phình to | Gate từng phase, backlog |

## Độ phủ sáu lĩnh vực

| Lĩnh vực | Bản đầu | Tiếp theo |
|---|---|---|
| Tiếng Việt | Tìm đồ vật, thoại trong thế giới | Kể chuyện tranh, âm đầu |
| Toán | Đếm cà rốt | 6–10, so sánh nhiều/ít |
| Logic | Ghép hình | Phân loại, mẫu lặp |
| Khám phá | Nhà của động vật, vật trong khu | Con vật và thức ăn, thời tiết |
| Tiếng Anh | Chưa có | **Ưu tiên 1:** nghe từ, chọn hình |
| Sáng tạo | Góc tô màu | Giữ lại tranh của bé, âm thanh |

## Backlog

Chưa duyệt để làm; mỗi mục cần đồng ý trước:
- Tiếng Anh và khu tương ứng.
- Lưu tranh của bé và treo bức mới nhất lên tường ở Xóm Nhỏ (đổi `MiniGameResult` và save, cần migration giữ tiến độ cũ). *Đã đề xuất 2026-12-27; chủ dự án ghi nhận và hoãn, chưa làm khi chưa được duyệt.*
- Khu mới, ngày/đêm, thời tiết, trang trí nhà.
- Khu rộng hơn một màn hình (camera), waypoint.
- Xuất/nhập save; nhiều hồ sơ trẻ trên một máy.
- Google Play; iPad.

**Không làm:** AI trò chuyện, nhận dạng giọng nói, multiplayer, cloud, tài khoản, thanh toán, leaderboard, thế giới 3D, phân tích phát triển trẻ.
