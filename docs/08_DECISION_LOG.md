# 08. Decision Log

**Nguồn có thẩm quyền cao nhất** về quyết định sản phẩm và kiến trúc. Tài liệu khác mâu thuẫn với file này thì file này đúng, và tài liệu kia phải được sửa.

## Nhãn dùng trong toàn bộ tài liệu

| Nhãn | Nghĩa |
|---|---|
| **[CHỐT]** | Chủ dự án đã duyệt. Muốn đổi phải có DEC mới |
| **[ĐỀ XUẤT KỸ THUẬT]** | Lựa chọn kỹ thuật có lý do. Được làm theo; đổi lớn phải hỏi |
| **[GIẢ ĐỊNH]** | Tạm dùng để thiết kế không bị tắc. Chưa được duyệt |
| **[CÂU HỎI MỞ]** | Cần chủ dự án trả lời (mục cuối file) |

Mục không có nhãn là đặc tả thiết kế suy ra từ các quyết định đã chốt: được làm theo, chỉnh được khi playtest cho thấy cần.

## Tổng quan

| ID | Quyết định | Trạng thái |
|---|---|---|
| DEC-001 | Mini-game Collection | **Superseded** bởi DEC-007 |
| DEC-002 | Android tablet trước | Accepted |
| DEC-003 | Cân bằng sáu lĩnh vực | Accepted |
| DEC-004 | Giọng nữ tiếng Việt | Accepted |
| DEC-005 | React + TypeScript + Vite + PWA, local-only | Accepted, bổ sung bởi DEC-011; cách cài theo DEC-018 |
| DEC-006 | An toàn trẻ em | Accepted |
| DEC-007 | Hybrid Adventure là hướng sản phẩm | Accepted |
| DEC-008 | Khám phá kiểu Hybrid | Accepted |
| DEC-009 | Tương tác bằng chạm | Accepted |
| DEC-010 | Mini-game mở được từ Adventure và Library | Accepted |
| DEC-011 | Vẽ thế giới bằng React DOM + SVG/CSS | Accepted, có gate đo |
| DEC-012 | Thế giới đầu: 1 sân nhà + 3 khu | Accepted |
| DEC-013 | Ghép hình: một trò, ba mức | Accepted |
| DEC-014 | Bộ tài liệu chuẩn ở `docs/` | Accepted |
| DEC-015 | Git và remote GitHub | Accepted |
| DEC-016 | Làm code liên tục qua các phase, gate thiết bị để mở | Accepted |
| DEC-017 | Giữ web, cài bằng PWA cho tablet trong nhà | Phần giữ web: Accepted. Phần cài PWA: **Superseded** bởi DEC-018 |
| DEC-018 | Cài bằng APK bọc web | Accepted |
| DEC-019 | Nâng chất lượng dạy học cho 4-6 tuổi, giọng tổng hợp thu sẵn | Accepted |
| DEC-020 | Trò thứ năm: Góc tô màu (Sáng tạo) | Accepted |

DEC-007 đến DEC-015 được chủ dự án duyệt ngày 2026-12-26.

---

## DEC-001: Product format (LỊCH SỬ)

**Status: SUPERSEDED bởi DEC-007. Không còn hiệu lực.**

Nội dung cũ: Little Wonder World là mini-game collection; bé chọn trò từ Home/Library; không có Adventure World, world map, campaign hoặc quest chain.

**Phần còn giữ:** mỗi mini-game độc lập về luật và phiên chơi; các trò dùng chung UI, audio, progress, rewards, Parent Mode; không bắt chơi theo thứ tự.

## DEC-002: Target device

**Status:** Accepted

- Android tablet là nền tảng ưu tiên; tablet-first, hỗ trợ landscape và portrait.
- Cài bằng APK bọc web (DEC-018, thay cho PWA cài từ Chrome).
- Chưa viết lại bằng native hoặc phát hành Google Play nếu chưa có quyết định riêng.

## DEC-003: Learning balance

**Status:** Accepted

Phát triển cân bằng sáu lĩnh vực: Tiếng Việt, Toán, Logic và hình học, Khám phá thế giới, Tiếng Anh, Sáng tạo. Không yêu cầu mỗi phiên chơi có đủ sáu; roadmap nội dung phải theo dõi độ phủ. Bốn trò đầu phủ bốn lĩnh vực đầu; Tiếng Anh và Sáng tạo nằm trong backlog ưu tiên.

## DEC-004: Voice

**Status:** Accepted

- Một giọng **nữ tiếng Việt** nhất quán làm người dẫn chính. Giọng đang dùng: xem Q-03.
- Ưu tiên audio local đã kiểm duyệt; không phụ thuộc Android TTS.
- Voice, music, SFX có âm lượng riêng.

## DEC-005: Technical architecture

**Status:** Accepted

- React + TypeScript + Vite + PWA, offline-first, local-only.
- Không backend, account, cloud sync, AI lúc chơi hoặc analytics.
- Không tự chuyển sang native/Flutter/Unity khi chưa được duyệt.
- Mỗi mini-game là module riêng, dùng chung runtime.

## DEC-006: Child safety

**Status:** Accepted

Không quảng cáo, mua hàng, chat, external links trong luồng của bé, tracking, camera, microphone hoặc location. Có Parent Mode và chức năng xóa tiến độ.

## DEC-007: Hybrid Adventure

**Status:** Accepted. Thay thế DEC-001.

- **Adventure là trải nghiệm chính** và là mô hình điều hướng trung tâm: mở app là vào thế giới.
- **Mini-game là hoạt động bổ trợ độc lập**, không phải toàn bộ gameplay.
- Không làm một thư viện mini-game rồi thêm Adventure để trang trí; không để Adventure thành "tính năng tương lai".

**Lý do:** sản phẩm phải giống một thế giới nhỏ bé muốn khám phá, không phải bộ bài tập khoác áo trò chơi.

**Hệ quả:** cần Adventure Engine và World Content System; roadmap làm Adventure trước mini-game.

## DEC-008: Hybrid exploration

**Status:** Accepted

- Bé tự do khám phá các khu đang có; game gợi ý nhẹ, không ép tuyến đường.
- Không timer, áp lực thất bại hoặc phạt khi "đi sai".
- Không bắt hoàn thành hoạt động mới được đi tiếp.
- Không phải open world lớn: thế giới gọn, dễ hiểu với trẻ 4 tuổi.

## DEC-009: Tap-based interaction

**Status:** Accepted

- Chạm chỗ trống để nhân vật đi tới; chạm vật, NPC, hoạt động để tương tác.
- Không yêu cầu joystick, bàn phím, kéo chính xác, đa chạm hoặc menu phức tạp.
- Màn hình không cần nhân vật thì cho chạm trực tiếp, không ép di chuyển.
- Kéo-thả chỉ được là **cách phụ**; mọi thứ phải làm được chỉ bằng chạm.

## DEC-010: Dual-entry mini-games

**Status:** Accepted

- Mỗi mini-game chơi được từ Adventure **và** trực tiếp từ Library.
- Hai lối vào dùng cùng một implementation và service; không phụ thuộc Adventure đang chạy.
- Trả về kết quả chuẩn hóa, không phân biệt nơi mở.

## DEC-011: Rendering bằng React DOM + SVG/CSS

**Status:** Accepted, có điều kiện kiểm chứng ở gate Phase 2.

- Không thêm game engine. Logic thế giới là TypeScript thuần, tách khỏi phần vẽ.
- Đo prototype trên **tablet thật** ở Phase 2. Không đạt sau khi tối ưu, hoặc thật sự cần đồ họa 2D nâng cao, thì đánh giá PixiJS cho phần vẽ, giữ nguyên logic và nội dung. Việc đổi cần DEC mới.

- Giả định quy hoạch: khoảng 15 vật tương tác mỗi cảnh.
- Phaser chỉ xem xét khi gameplay thật sự thành mô hình game engine. Không đổi vì nhu cầu giả định, không chạy hai engine cùng lúc.

**Hồ sơ đầy đủ** (yêu cầu, so sánh, ngưỡng, kết quả đo, gate): [ADR-0001](adr/0001-adventure-rendering.md).

## DEC-012: Quy mô thế giới đầu tiên

**Status:** Accepted

Một sân nhà trung tâm + ba khu. Phase 2 chỉ làm sân nhà + Vườn Cà Rốt để kiểm chứng trước. *Tên khu và nhân vật vẫn là giả định (Q-04).*

## DEC-013: Trò Ghép hình

**Status:** Accepted

Một trò duy nhất: intro ghép hình tròn/vuông/tam giác vào bóng, easy ghép tranh 2–3 mảnh, medium 4 mảnh. Giải quyết mâu thuẫn giữa tài liệu cũ (hình vào bóng) và yêu cầu mới (Jigsaw Puzzle).

## DEC-014: Vị trí tài liệu

**Status:** Accepted

Bộ chuẩn ở `docs/`, `CLAUDE.md` và `README.md` ở gốc repo. Hai bộ cũ ở `docs/archive/`, chỉ để truy vết.

## DEC-015: Git

**Status:** Accepted

Dùng git, remote `https://github.com/Vulong112200/Little_Wonder_World.git`, nhánh chính `main`. Commit và push khi chủ dự án yêu cầu. Trả lời câu hỏi mở Q-05 trước đây.

## DEC-016: Làm code liên tục qua các phase

**Status:** Accepted   **Ngày:** 2026-12-27

**Quyết định:** chủ dự án yêu cầu hoàn thiện hệ thống liên tục, không dừng hỏi giữa các bước; mỗi bước xong thì cập nhật tài liệu, commit và push. Vì vậy code của phase sau được làm khi phase trước còn việc cần người hoặc tablet.

**Không đổi:** gate **không** được coi là đã qua. Việc cần tablet thật, bé chơi thử, chọn giọng, duyệt hình, nội dung, license và phát hành vẫn để `[ ]` cho tới khi người thật xác nhận. Mọi luật an toàn, offline và ngưỡng ADR-0001 giữ nguyên.

**Hệ quả:** nếu đo trên tablet không đạt ngưỡng thì phần `adventure/view` có thể phải làm lại sau khi đã có nội dung; ranh giới domain/view giới hạn thiệt hại đó. Không cài thêm package khi chưa được duyệt riêng.

## DEC-017: Giữ web, cài bằng PWA cho tablet trong nhà

**Status:** Giữ web: Accepted. Cài bằng PWA và GitHub Pages: SUPERSEDED bởi DEC-018.   **Ngày:** 2026-12-27

**Quyết định:** game chỉ dùng trên tablet trong nhà. Giữ công nghệ web (DEC-005) và cài bằng PWA từ một địa chỉ static hosting HTTPS chỉ chứa file app. Hosting đầu tiên là GitHub Pages, đưa bản mới lên bằng tay.

**Lý do:** game 2D nhẹ, chỉ chạm, offline, không cần camera, mic, vị trí hay tài khoản, nên lợi thế của native ít có giá trị. Code PWA đã có sẵn. "Viết bằng web" và "phân phối bằng PWA" là hai lựa chọn riêng: đổi cách phân phối không phải viết lại game.

**Phương án khác:**
- **APK bọc web bằng Capacitor:** không cần hosting, dữ liệu tách khỏi Chrome; thêm dependency, Android SDK, ký và cài lại APK. Là đường lui.
- **Flutter, Kotlin, Godot, Unity:** phải viết lại; chưa có số đo nào cho thấy cần.

**Xét lại, ưu tiên Capacitor, khi** (cần DEC mới):
- Chrome trên Tab A7 từ chối `navigator.storage.persist()`.
- PWA không cài được hoặc không chạy offline ổn định trên Tab A7.
- Không muốn giữ hosting, hoặc muốn phát hành Google Play.

Hiệu năng không đạt **không** phải lý do chọn Capacitor, vì WebView cũng dùng Chromium: đi theo gate [ADR-0001](adr/0001-adventure-rendering.md).

**Hệ quả:**
- Trang game công khai với ai biết link; tiến độ của bé chỉ nằm trên tablet.
- Save gắn với địa chỉ web và không tự chuyển sang địa chỉ khác hay sang APK. Phải chốt cách cài và địa chỉ trước khi bé chơi lâu dài.
- P1-08 vẫn mở cho tới khi thử đạt trên tablet thật.

## DEC-018: Cài bằng APK bọc web

**Status:** Accepted. Thay cách cài ở DEC-017 và DEC-002; phần giữ công nghệ web vẫn hiệu lực.   **Ngày:** 2026-12-27

**Quyết định:** cách cài chính trên tablet trong nhà là APK tạo bằng `npm run build:apk` và cài trực tiếp. APK là một vỏ Android mỏng hiện bản build web trong WebView, tự viết, không dùng Capacitor hay Gradle. Không dùng GitHub Pages hay hosting khác. Chưa phát hành Google Play.

**Lý do:** không cần hosting nên game không công khai; app không xin quyền nào, kể cả Internet; xóa dữ liệu Chrome không làm mất tiến độ. Bản thử đã chạy được trên Tab A7 và toàn bộ code game được giữ nguyên. Chrome trên Tab A7 cũng từ chối `navigator.storage.persist()` (đo ngày 2026-12-27 qua localhost, chưa cài PWA), đúng một điều kiện xét lại của DEC-017.

**Phương án khác:** PWA qua GitHub Pages (DEC-017): cập nhật tiện hơn nhưng cần hosting công khai, và dữ liệu phụ thuộc Chrome. Capacitor: thêm dependency mà chưa cần tới.

**Hệ quả:**
- Mỗi lần cập nhật phải build và cài đè APK mới. Không gỡ app trước khi cập nhật: gỡ app hoặc xóa dữ liệu app là mất tiến độ.
- Khóa ký ở `android/signing/` nằm ngoài git và **phải được sao lưu riêng**. Mất khóa thì không cài đè được, phải gỡ app và mất tiến độ.
- Không đổi package name `vn.littlewonderworld.app` hay địa chỉ nội bộ trong `MainActivity`: đổi là mất tiến độ.
- Hiệu năng phải được đo cả trong WebView của APK, theo ADR-0001.
- Code PWA (`scripts/pwa.js`, `scripts/sw.js`) còn dùng cho bản chạy trên trình duyệt và test, không phải cách cài được hỗ trợ.
- P1-08 vẫn mở cho tới khi thử APK ở chế độ máy bay và sau khi khởi động lại máy.

## DEC-019: Nâng chất lượng dạy học cho 4-6 tuổi

**Status:** Accepted   **Ngày:** 2026-12-27

**Quyết định:**
- Làm sâu cho trẻ **4-6 tuổi** trước. Chỉ xét 7-10 tuổi sau khi bé chơi thử thấy tốt, và cần DEC mới.
- **Sửa bốn trò hiện có rồi mới mở rộng.** Mỗi trò mới vẫn phải được duyệt riêng.
- Giọng đọc là **giọng nữ tổng hợp, tạo sẵn thành file** và đóng gói trong app. Không tạo giọng lúc chơi, không gọi mạng, đúng DEC-004.

**Lý do:** review ngày 2026-12-27 thấy phần dạy còn mỏng: chạm đoán vẫn được tính là tự làm, không có làm mẫu, ghép hình không gọi tên hình, sai mà không được giải thích. Trò mới dùng chung `minigames/kit`, nên sửa phần chung trước.

**Phương án khác:** làm cho 4-10 tuổi ngay (gần như hai sản phẩm); thêm lĩnh vực mới trước (trò mới mang theo lỗi cũ); người thân thu hoặc thuê người đọc.

**Hệ quả:** giọng cụ thể, vùng miền và giấy phép vẫn chờ chủ dự án nghe rồi chọn (Q-03). Mọi câu phải có người nghe duyệt (Q-06). Task ở Phase 8 của [06](06_ROADMAP_AND_ACCEPTANCE.md).

## DEC-020: Góc tô màu, trò đầu tiên của lĩnh vực Sáng tạo

**Status:** Accepted   **Ngày:** 2026-12-27

**Quyết định:** chủ dự án duyệt giọng và yêu cầu làm phần Sáng tạo. Thêm trò `art-corner` ([10 §3.5](10_MINIGAMES.md)) và nhân vật Nhím Nâu ở Xóm Nhỏ. Bé tự chọn tranh, tô và dán tùy ý, tự quyết định khi nào xong.

- **Không có đúng hay sai**, không chấm, không so sánh, không khen chê đẹp xấu. Mọi lượt báo `support: none`; mức cao hơn chỉ nghĩa là nhiều đồ vẽ hơn.
- Làm trước P8-12 (bé chơi thử) theo yêu cầu của chủ dự án. P8-12 vẫn mở và nay gồm cả trò này.
- **Tranh của bé chưa được lưu lại.** Trong làng chỉ có dấu ấn chung. Lưu tranh cần đổi `MiniGameResult` và cấu trúc save, nên để thành quyết định riêng.

**Phương án khác:** vẽ tự do bằng ngón tay (cần kéo liên tục, trái nguyên tắc "chạm là đủ"); trang trí nhà trong thế giới (đụng tới lõi Adventure).

---

**Q-01 đã trả lời (2026-12-27):** máy chuẩn là Galaxy Tab A7 (SM-T500), Android 12, khoảng 2,8 GB RAM, màn 2000 × 1200 60 Hz, chủ dự án đã kết nối để thử.

**Q-02 đã trả lời (2026-12-27):** APK bọc web cài trực tiếp, xem DEC-018. Q-07 (có dùng APK thay PWA không) đóng cùng lúc.

## Câu hỏi mở

| ID | Câu hỏi | Cần trước | Khuyến nghị |
|---|---|---|---|
| Q-03 | Giọng tổng hợp nào (DEC-019), vùng miền, quyền sử dụng? | P6-01 | **Đã trả lời 2026-12-27:** chủ dự án giao Claude chọn, rồi nghe và duyệt giọng. Dùng Piper `vi_VN-vais1000-medium`, chậm hơn mặc định (`length_scale` 1.2), dữ liệu CC BY 4.0. Phát âm từng câu vẫn cần nghe duyệt (Q-06). Đổi giọng chỉ cần chạy lại `npm run build:voice -- --all` |
| Q-04 | Duyệt tên nhân vật, tên khu, phong cách hình, nguồn asset? | P2 dùng hình tạm; chốt trước Phase 6 | Duyệt đề xuất ở [09](09_ADVENTURE_WORLD.md) |
| Q-06 | Ai rà soát nội dung giáo dục và phát âm? | Trước khi bé dùng bản Phase 6 | Một người lớn thành thạo tiếng Việt, lý tưởng là giáo viên mầm non |

## Thứ tự ưu tiên khi mâu thuẫn

1. Quyết định mới nhất chủ dự án xác nhận trực tiếp (phải ghi lại vào đây).
2. File này.
3. Tài liệu chuyên đề 01–07, 09–13.
4. `docs/archive/`: không có hiệu lực.

Vẫn mâu thuẫn thì dừng và hỏi. Không tự đoán.

## Mẫu quyết định mới

```md
## DEC-0NN: <tên>
**Status:** Proposed | Accepted | Superseded bởi DEC-0MM   **Ngày:** YYYY-MM-DD
**Quyết định:** ...
**Lý do:** ...
**Phương án khác:** ...
**Hệ quả:** ... (tài liệu, module bị ảnh hưởng)
```
