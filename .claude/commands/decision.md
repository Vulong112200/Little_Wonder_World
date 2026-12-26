---
description: Soạn một quyết định sản phẩm hoặc kiến trúc để duyệt
argument-hint: <tên quyết định>
---
Soạn quyết định **$ARGUMENTS** theo mẫu cuối `docs/08_DECISION_LOG.md`.

1. Tìm DEC, ADR liên quan và nêu phần mâu thuẫn.
2. Trình bày bối cảnh, khuyến nghị, phương án khác, trade-off, tài liệu và module bị ảnh hưởng.
3. Hỏi người dùng. Chỉ ghi `Accepted` khi người dùng đồng ý rõ ràng; ghi trước đó thì dùng `Proposed`.
4. Sau khi duyệt: thêm DEC mới, đánh dấu DEC cũ `Superseded` (không xóa), sửa mọi tài liệu liên quan. Quyết định kỹ thuật cần số đo hoặc phân tích dài thì thêm `docs/adr/NNNN-<tên>.md`.
