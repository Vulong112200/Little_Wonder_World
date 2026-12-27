# ADR-0001: Công nghệ vẽ Adventure

- **Status:** Accepted cho phạm vi ban đầu. Phần đo thực tế: **xong ngày 2026-12-27, giữ nguyên quyết định**.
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
| FPS trung bình khi đứng yên | ≥ 55 (màn 60 Hz) | lần 1: 53,5 (**không đạt**, xem dưới); lần 2, 3, A: 60; B: 59,9 |
| FPS trung bình khi nhân vật đi | ≥ 50 | 59,8 đến 60 ở cả năm lần |
| Frame time p95 khi đi | ≤ 25 ms | 16,8 ms; B: 17,1 ms |
| Frame > 50 ms trong 60 giây chơi | ≤ 3 | lần 3: 1 trong 63,7 giây |
| Chạm → phản hồi nhìn thấy | ≤ 100 ms | giữa 72 đến 80 ms, nhưng **có lần vượt**: lần 3 là 13/129 lần, tối đa 184; A tối đa 112; B tối đa 104 |
| Chuyển khu (asset đã cache) | ≤ 500 ms, không khựng thấy rõ | A: từ lúc tới nơi đến khi vẽ khu mới, giữa 28 ms, tối đa 53 ms |
| Bộ nhớ sau 20 lần đổi khu | Không tăng liên tục; ≤ 250 MB | JS heap không tăng (10 MB; A: 2,3 MB); **chưa đo tổng RAM** |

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

**Giữ DOM + SVG/CSS.** Trong APK, là bản bé dùng (DEC-018), mọi ngưỡng đều đạt. Trong Chrome, riêng chạm → phản hồi có lần vượt; Chrome không còn là cách cài.

**Đo trong APK** (bản debug, `--app`, 15 vật, 5 animation, 62,5 giây):

| Chỉ số | Kết quả |
|---|---|
| Đứng yên / đi | 60 / 60 fps; p95 khi đi 16,8 ms |
| Frame > 50 ms | 0 |
| Chạm → phản hồi, 120 sự kiện | giữa 48, tối đa 80 ms |
| 20 lần đổi khu | 58,6 fps, frame dài nhất 33,5 ms |
| Bộ nhớ sau 20 lần đổi khu | JS heap 10 MB, không tăng; PSS khoảng 199 MB (app 133 + tiến trình vẽ 66) |

**Đo lại sau Phase 8** (2026-12-27, bản debug mã 26, cùng điều kiện): đứng yên và đi 60 fps; 20 lần đổi khu 57,8 fps, một frame 83 ms; chạm → phản hồi giữa 48, tối đa 96 ms; PSS khoảng 196 MB. Mức `hard` của bốn trò, mỗi trò khoảng 11 giây chạm liên tục: 58,8 đến 59,8 fps, tổng 4 frame > 50 ms (dài nhất 117 ms, ở Ghép hình), chạm tối đa 88 ms.

**Đo lại khi có giọng đọc** (2026-12-27, bản debug mã 28, cùng điều kiện): đứng yên và đi 60 fps; 20 lần đổi khu 57,8 fps; 2 frame > 50 ms; chạm → phản hồi giữa 48 ms, không lần nào quá 100 ms; PSS khoảng 216 MB (133 + 84). Mức `hard`: 59,5 đến 59,9 fps, tổng 3 frame > 50 ms (dài nhất 67 ms), chạm tối đa 80 ms.

Một lần đo trước đó chỉ có 4 animation (chưa đúng điều kiện): 2 frame > 50 ms, chạm tối đa 96 ms, cũng trong ngưỡng. Bảng ngưỡng ở trên ghi số đo trong Chrome.

**Đo trong Chrome** ngày 2026-12-27: Tab A7 (SM-T500), Android 12, Chrome 159, màn 60 Hz; 15 vật, 6 animation. Lần 1 đến 3 bằng `scripts/measure-tablet.mjs`; A và B do một phiên làm việc khác đo, B đọc khung hình thật từ SurfaceFlinger.

- Lần 1 khựng 850 ms một lần lúc đứng yên. Giả thuyết: do script chèn vật ngay trước khi lấy mẫu. Từ lần 2, script chờ 3 giây rồi mới đo; bốn lần sau không gặp lại. Ngưỡng không đổi.
- Chạm → phản hồi: JavaScript thường chỉ mất 1 đến 8 ms; cú 184 ms không rõ vật đích, mất 43 ms JavaScript. Trang trống trên cùng máy: giữa 32, tối đa 48 ms. Bỏ filter, nền, gợn chạm hay ẩn các vật đều không đổi trung vị 72 ms, nên chưa tìm ra nguyên nhân. Cảnh không thêm vật nhân bản: 32 lần, tối đa 96 ms.
- Giới hạn: cú chạm giả lập qua DevTools, chưa gồm độ trễ tấm cảm ứng (trong APK, cú chạm đi qua hệ thống Android). Thời gian từ lúc tới nơi đến khi vẽ khu mới chỉ đo trong Chrome.
