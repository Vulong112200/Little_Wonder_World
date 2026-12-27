# ADR-0001: Công nghệ vẽ Adventure

- **Status:** Accepted cho phạm vi ban đầu. Phần đo thực tế: **có hai lần đo, chưa kết luận**.
- **Ngày:** 2026-12-26
- **Decision Log:** [DEC-011](../08_DECISION_LOG.md)

## Bối cảnh

Little Wonder World là trải nghiệm khám phá giáo dục, không phải game hành động nặng đồ họa. Thế giới đầu gồm các cảnh nhỏ độc lập, tap-to-move, animation đơn giản, ít hiệu ứng, cần accessibility tốt và vùng chạm lớn. Giả định quy hoạch: khoảng **15 vật tương tác mỗi cảnh** (trần kỹ thuật để đo; thiết kế cho bé dùng ít hơn).

## Quyết định

Dùng **React DOM + SVG/CSS**. Đây là lựa chọn ưu tiên đơn giản có chủ đích.

Yêu cầu bắt buộc:

1. Tách bốn phần: world state, interaction, movement, rendering.
2. Không tính di chuyển trong React component.
3. Movement controller không phụ thuộc renderer.
4. Tọa độ thế giới độc lập với tọa độ màn hình.
5. Interface rõ cho vật, NPC, nhân vật, phần tử tương tác.
6. Không re-render React theo từng frame khi có animation.
7. SVG cho hình vector; CSS hoặc Web Animations API cho chuyển động đơn giản.
8. Vùng chạm đủ lớn cho mọi tương tác quan trọng.
9. UI của Adventure và service dùng chung không phụ thuộc cách vẽ.

Renderer **không sở hữu**: tiến độ học, lưu phần thưởng, logic mini-game, điều hướng ứng dụng, luật tiến trình thế giới.

Cách hiện thực: [05 §5](../05_TECHNICAL_SPEC.md).

## Phương án đã cân nhắc

| | React DOM + SVG/CSS | Canvas tự viết | PixiJS | Phaser |
|---|---|---|---|---|
| Độ phức tạp | Thấp, một mô hình UI | Cao: tự làm hit-test, animation | Trung bình | Trung bình–cao: hai mô hình UI |
| Hiệu năng cảnh nhỏ | Dự kiến đủ, **phải đo** | Tốt | Tốt | Tốt |
| Nhiều sprite, particle, camera | Yếu | Tự làm | Mạnh | Mạnh |
| Accessibility | Có sẵn (button, label, focus) | Phải làm lớp song song | Phải làm thêm | Phải làm lớp song song |
| Test | Testing Library, Playwright | Khó | Khó | Khó |
| Mini-game | Dùng chung UI | UI riêng | UI riêng | Dễ kéo mini-game vào engine |
| Dependency | Không thêm | Không thêm | Thêm một | Thêm một, lớn nhất |

## Đo ở Phase 2

Thiết bị thật, bản build production. Ghi thông số máy **trước khi** diễn giải kết quả. Ngưỡng là đề xuất, được chốt cùng chủ dự án trước khi đo; không sửa ngưỡng sau khi thấy số. **Chốt ngày 2026-12-27, trước lần đo đầu:** dùng nguyên các ngưỡng dưới đây.

**Cảnh đo:** 15 vật tương tác, 5 animation môi trường chạy cùng lúc, 1 nhân vật, 1 NPC, có audio.

**Thiết bị:** Galaxy Tab A7 (SM-T500) · Snapdragon 662 (`bengal`) · RAM khoảng 2,8 GB · Android 12 · Chrome 159.0.8154.112 · 2000 × 1200, 60 Hz

| Chỉ số | Ngưỡng đề xuất | Kết quả |
|---|---|---|
| FPS trung bình khi đứng yên | ≥ 55 (màn 60 Hz) | lần 1: 53,5 (**không đạt**); lần 2: 60 |
| FPS trung bình khi nhân vật đi | ≥ 50 | 59,9; 60 |
| Frame time p95 khi đi | ≤ 25 ms | 16,8 ms cả hai lần |
| Frame > 50 ms trong 60 giây chơi | ≤ 3 | chưa đo đủ 60 giây |
| Chạm → phản hồi nhìn thấy | ≤ 100 ms | lần 1: tối đa 1008 ms; lần 2: tối đa 184 ms (**không đạt**) |
| Chuyển khu (asset đã cache) | ≤ 500 ms, không khựng thấy rõ | chưa đo riêng thời gian; 20 lần đổi khu: 57,6 và 58,2 fps, 1 frame > 50 ms mỗi lần đo |
| Bộ nhớ sau 20 lần đổi khu | Không tăng liên tục; ≤ 250 MB | JS heap 10 MB, không tăng; chưa đo tổng bộ nhớ |

Công cụ: `node scripts/measure-tablet.mjs` (bản build thật, tablet nối USB). Ngoài ra có thể dùng Chrome DevTools qua USB debugging (Performance, Memory) và quay chậm màn hình cho độ trễ chạm.

## Gate chuyển đổi

- **Giữ DOM + SVG/CSS** nếu đạt ngưỡng và tương tác tốt.
- Chưa đạt: tối ưu trước (giảm node SVG, ảnh WebP cho nền, chỉ animate `transform`/`opacity`), đo lại.
- **Xem xét PixiJS** khi thật sự cần: nhiều sprite động, hiệu ứng phức tạp, camera/world rendering, hoặc vẫn không đạt sau tối ưu.
- **Xem xét Phaser** khi gameplay thật sự thành mô hình game engine: quản lý scene lớn, vật lý, cơ chế phức tạp.
- Không đổi vì nhu cầu giả định. Không chạy hai engine cùng lúc.

## Hệ quả

- **Được:** ít dependency, accessibility và test sẵn có, một cách làm UI.
- **Mất:** không có camera, particle, sprite batching sẵn.
- **Nếu đổi renderer:** thay `src/adventure/view/`. Giữ nguyên `src/adventure/domain/`, content, mini-game, service và save. SVG có thể phải chuyển thành texture; phải làm lại lớp accessibility cho canvas.

## Kết luận sau khi đo

**Chưa kết luận.** Đo ngày 2026-12-27 bằng `scripts/measure-tablet.mjs`: Tab A7 (SM-T500), Android 12, Chrome 159, 2000 × 1200 60 Hz; 15 vật, 6 animation.

- Lần 1 có một lần khựng 850 ms lúc đứng yên. Giả thuyết: do script chèn vật ngay trước khi lấy mẫu. Vì vậy lần 2 chờ 3 giây (trước là 0,5) rồi mới đo; đây là đổi cách đo, không đổi ngưỡng.
- Chạm → phản hồi còn vượt ngưỡng. Số tối đa gồm cả cú chạm Bắt đầu; cần tách riêng cú chạm trong thế giới.
- Còn thiếu: 60 giây chơi liên tục, thời gian chuyển khu, tổng bộ nhớ.
