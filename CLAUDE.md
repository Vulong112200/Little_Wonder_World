# Little Wonder World: hướng dẫn cho Claude Code

Trò chơi **phiêu lưu giáo dục** cho trẻ khoảng 4 tuổi trên Android tablet. Bé chạm để dẫn một nhân vật đi quanh thế giới nhỏ, gặp các bạn, khám phá và chơi mini-game.

Trao đổi và viết tài liệu bằng **tiếng Việt**; tên code và thuật ngữ kỹ thuật bằng tiếng Anh.

## Mục tiêu

Một thế giới nhỏ bé muốn khám phá, nơi việc học đến từ chơi, nghe, nhìn và chạm. Không phải bộ bài tập khoác áo trò chơi. Kiến trúc phải cho phép thêm khu, nhân vật, mini-game mà không viết lại lõi.

## Hướng sản phẩm đã chốt: Hybrid Adventure

- **Adventure là trải nghiệm chính**; mở app là vào thế giới.
- **Mini-game là hoạt động bổ trợ độc lập**, mở được từ thế giới **và** từ Thư viện, cùng một implementation.
- **Khám phá Hybrid:** tự do trong các khu, gợi ý nhẹ, không khóa, không ép thứ tự.
- **Chạm là đủ:** không joystick, bàn phím, kéo chính xác, đa chạm.
- Bản đầu: 1 sân nhà + 3 khu; 4 trò (đếm cà rốt, tìm đồ vật, ghép hình, nhà của động vật). Sau đó thêm Góc tô màu (DEC-020).
- Giọng **nữ tiếng Việt**. Học cân bằng sáu lĩnh vực.

Hướng "Mini-game Collection" cũ **đã bị thay thế** (DEC-001). `docs/archive/` chỉ để truy vết, **không dùng làm căn cứ, không sửa**.

## Đọc trước

| File | Khi nào |
|---|---|
| [docs/08_DECISION_LOG.md](docs/08_DECISION_LOG.md) | **Luôn.** Thẩm quyền cao nhất |
| [docs/06_ROADMAP_AND_ACCEPTANCE.md](docs/06_ROADMAP_AND_ACCEPTANCE.md) | **Luôn.** Trạng thái, task, gate |
| [README.md](README.md) | Tổng quan và bản đồ tài liệu |
| [docs/05_TECHNICAL_SPEC.md](docs/05_TECHNICAL_SPEC.md) | Trước khi viết code: module, contract |
| [docs/adr/0001-adventure-rendering.md](docs/adr/0001-adventure-rendering.md) | Động tới Adventure, animation, hiệu năng |
| [docs/04_GAME_DESIGN.md](docs/04_GAME_DESIGN.md), [docs/09_ADVENTURE_WORLD.md](docs/09_ADVENTURE_WORLD.md) | Gameplay, thế giới |
| [docs/10_MINIGAMES.md](docs/10_MINIGAMES.md) | Mini-game |
| [docs/11_DATA_AND_PERSISTENCE.md](docs/11_DATA_AND_PERSISTENCE.md) | Lưu dữ liệu |
| [docs/12_UX_AUDIO_AND_ASSETS.md](docs/12_UX_AUDIO_AND_ASSETS.md) | UI, audio, asset |
| [docs/13_SAFETY_AND_TESTING.md](docs/13_SAFETY_AND_TESTING.md) | Riêng tư, test |
| [docs/02_PEDAGOGY_AND_LEARNING.md](docs/02_PEDAGOGY_AND_LEARNING.md) | Nội dung học |
| [docs/07_CLAUDE_CODE_GUIDE.md](docs/07_CLAUDE_CODE_GUIDE.md) | Công thức thêm khu, trò, nhân vật |

## Luật bất biến

1. **Không trái Decision Log.** Đổi sản phẩm hoặc kiến trúc lớn: dừng, giải thích, chờ duyệt (`/decision`).
2. **Đi theo phase, từng task.** Không làm cả dự án một lần, không làm phase sau khi chưa qua gate.
3. **Hỏi trước khi** cài dependency, tải asset, thêm dịch vụ ngoài, đổi cài đặt hệ thống.
4. **Local-only, offline-first.** Không backend, account, cloud, analytics, AI lúc chơi, CDN.
5. **An toàn trẻ em.** Không quảng cáo, mua hàng, link ngoài, camera/mic/vị trí, dữ liệu cá nhân.
6. **Không áp lực.** Không timer, mạng, điểm, streak, leaderboard, loot box; không kết luận về năng lực trẻ.
7. **Xem code trước khi sửa**; không viết lại code đang chạy vì sở thích kiến trúc.
8. **Đo, không đoán.** Không ghi số hiệu năng hay "đã chạy offline" khi chưa thử trên tablet thật. Không hạ ngưỡng, skip test để qua gate.
9. **Giả định không phải yêu cầu.** Giữ nhãn [CHỐT] / [ĐỀ XUẤT KỸ THUẬT] / [GIẢ ĐỊNH] / [CÂU HỎI MỞ].
10. **Commit/push chỉ khi người dùng yêu cầu.** Không commit bí mật hoặc asset thiếu license.

## Kiến trúc tóm tắt

React + TypeScript strict + Vite + IndexedDB, đóng gói APK bọc web. Thế giới vẽ bằng **React DOM + SVG/CSS**, không engine.

- `adventure/domain` thuần TypeScript: không React, DOM, pixel. `adventure/view` chỉ vẽ và gửi intent; không render React theo frame.
- Mini-game không import `adventure`, `progress`, `rewards`, `persistence` hay trò khác, và không biết nơi mở.
- Chỉ `app` (session host) giữ `LaunchSource` và `SaveData`, áp kết quả, gọi lưu.
- Audio luôn qua `audio`; nội dung luôn ở `content`, không ghi cứng trong component.

## Quy trình

- `/status` đầu phiên · `/task <id>` làm một task · `/gate <n>` cuối phase · `/decision <tên>` khi cần quyết định.
- Logic quan trọng phải có test. Đổi hành vi thì cập nhật tài liệu trong cùng thay đổi.
- Xong task: tick và cập nhật mục **Trạng thái** trong roadmap.
- Không tự tạo sub-agent; chỉ khi việc độc lập, song song thật và đáng chi phí.

## Môi trường

Windows 11, PowerShell 5.1 và Git Bash. Có Node 24, npm 11, Git, JDK 17.

| Lệnh | Việc |
|---|---|
| `npm run dev` | Dev server |
| `npm run check` | Bắt buộc trước khi báo xong: `typecheck`, `lint`, `test`, `build` |
| `npm run test:e2e` | Build rồi chạy luồng thật trên Edge/Chrome headless |
| `npm run preview` | Xem bản build |
| `npm run build:apk` | Tạo APK, cách cài chính thức (DEC-018). `-- --debug` để test trên tablet |

- Chạy test bằng `npm run test`, không gọi `vitest` trực tiếp: `scripts/vitest.mjs` sửa lỗi ổ đĩa `d:`/`D:` trên Windows.
- Ranh giới module nằm ở `scripts/boundaries.js`. Bị lint chặn thì sửa code; chỉ nới bảng khi [05 §3](docs/05_TECHNICAL_SPEC.md) đổi theo.
- Giữ TypeScript dưới 6.1 cho tới khi `typescript-eslint` hỗ trợ bản mới hơn. Phiên bản package được ghim chính xác.
