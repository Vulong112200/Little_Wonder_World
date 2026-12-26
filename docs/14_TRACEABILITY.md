# 14. Traceability Matrix

Yêu cầu đã duyệt → tài liệu → module → phase → tiêu chí (AC ở [06](06_ROADMAP_AND_ACCEPTANCE.md)).

| # | Yêu cầu | Quyết định | Đặc tả | Module | Phase | Tiêu chí |
|---|---|---|---|---|---|---|
| R01 | Adventure là trải nghiệm chính | DEC-007 | 01, 04, 09 | `app`, `adventure` | 2 | AC-01 |
| R02 | Mini-game độc lập, bổ trợ | DEC-007 | 10, 05 §6 | `minigames` | 3–4 | AC-05 |
| R03 | Mở từ Adventure và Library | DEC-010 | 05 §6, 10 §1 | `app`, `adventure`, `library` | 3 | AC-05, AC-06 |
| R04 | Kết quả chuẩn hóa | DEC-010 | 05 §6 | `minigames/runtime`, `contracts` | 3 | AC-06, contract test |
| R05 | Khám phá tự do, gợi ý nhẹ | DEC-008 | 04 §4, 09 §5 | `adventure`, `content` | 2, 4 | AC-02, AC-03 |
| R06 | Không khóa, không ép thứ tự | DEC-008 | 04 §6 | `adventure`, `library` | 2–5 | AC-02 |
| R07 | Tương tác bằng chạm, vùng chạm lớn | DEC-009 | 04 §3, 12 §2 | `adventure`, `ui`, `minigames` | 1–4 | AC-04 |
| R08 | Vẽ bằng DOM + SVG/CSS, tách logic | DEC-011 | ADR-0001, 05 §5 | `adventure/domain`, `adventure/view` | 2 | AC-12, gate 2 |
| R09 | Thế giới gọn: 1 sân nhà + 3 khu | DEC-012 | 09 | `content`, `adventure` | 2, 4 | AC-02 |
| R10 | Bốn mini-game đầu | DEC-007, 013 | 10 §3 | `minigames/games` | 3–4 | AC-05, AC-16 |
| R11 | Android tablet | DEC-002 | 05, 13 §5 | `app` | 1, 7 | AC-09, AC-12 |
| R12 | Khoảng 4 tuổi | DEC-007 | 02, 10, 12 | `content`, `learning` | 2–6 | AC-07, AC-16 |
| R13 | Học cân bằng | DEC-003 | 02 §9, 06 | `learning`, `content` | 4–5, backlog | AC-16 |
| R14 | Giọng nữ tiếng Việt | DEC-004 | 12 §5 | `audio`, `assets` | 1, 6 | AC-07, AC-14 |
| R15 | Offline-first, local-first | DEC-005 | 05 §8, 11 | `app`, `assets`, `persistence` | 1, 7 | AC-09, AC-10 |
| R16 | Không account, backend, cloud, AI | DEC-005 | 05, 13 §1 | toàn bộ | mọi phase | AC-11 |
| R17 | Không quảng cáo, tracking | DEC-006 | 13 | toàn bộ | mọi phase | AC-11 |
| R18 | Không phạt, timer, áp lực | DEC-006, 008 | 01 §5, 04 §8 | `minigames`, `ui` | 2–5 | AC-08 |
| R19 | Phần thưởng không cưỡng ép | DEC-006 | 04 §7 | `rewards` | 5 | AC-13 |
| R20 | Lưu, version, phục hồi | DEC-005 | 11 | `persistence`, `progress` | 1, 5, 7 | AC-10 |
| R21 | Khu người lớn có rào chạm nhầm | DEC-006 | 04 §9 | `parent` | 1, 5 | AC-04, AC-11 |
| R22 | Mở rộng không viết lại lõi | DEC-007 | 05 §3–6, 07 §4 | `content`, registry | 4 | AC-15 |
| R23 | Không kết luận năng lực trẻ | DEC-006 | 02 §7, §9 | `learning`, `parent` | 5 | Tiêu chí Phase 5 |
| R24 | Nội dung, license được rà soát | DEC-004, 006 | 12 §6–7 | `content`, `assets` | 4, 6 | AC-14 |

## 21 chủ đề bắt buộc

| Chủ đề | Nơi |
|---|---|
| Project overview | README |
| Product vision | 01 |
| Pedagogy, child UX | 02, 12 |
| Learning objectives, curriculum | 02 §9, 03 |
| Adventure world, narrative | 09 |
| Gameplay, interaction | 04 |
| Mini-game design | 10 |
| Progression, rewards | 04 §6–7 |
| UI/UX design system | 12 §1–4 |
| Audio, localization | 12 §5 |
| Technical architecture | 05, ADR-0001 |
| Data model, persistence | 11 |
| Asset pipeline | 12 §6 |
| Offline, performance | 05 §8–9 |
| Privacy, child safety | 13 §1–2 |
| Testing, quality | 13 §3–6 |
| Development roadmap | 06 |
| Acceptance criteria | 06 |
| Claude Code workflow | CLAUDE.md, 07 |
| Decision log | 08 |
| Backlog, future expansion | 06 |
