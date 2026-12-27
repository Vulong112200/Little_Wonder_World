# 11. Data & Persistence

> Căn cứ: DEC-005, DEC-006. Mọi dữ liệu nằm trên tablet; không có đồng bộ.

## 1. Chiến lược

**Một bản save duy nhất**, dạng JSON có phiên bản, trong IndexedDB. Dữ liệu rất nhỏ và luôn đọc cùng nhau, nên không chia bảng. Ghi một lần cho mỗi thay đổi giúp tiến độ và phần thưởng luôn khớp.

- Database `little-wonder-world`, object store `save`, hai khóa: `current` và `backup`.
- Không dùng localStorage: một nơi lưu, một cách xóa.

## 2. Schema (version 2)

```ts
interface SaveData {
  schemaVersion: 2;                                  // SaveMetadata
  updatedAt: string;
  settings: AppSettings;
  world: WorldProgress;
  games: Record<string, MiniGameProgress>;           // theo gameId
  learning: Record<string, LearningStatus>;          // theo skillId
  rewards: RewardInventory;
  recentSessions: SessionSummary[];                  // tối đa 20, mới nhất trước
}

interface AppSettings {
  volume: { voice: number; music: number; sfx: number };   // 0..1
  reducedMotion: boolean | null;                     // null = theo hệ thống
  breakReminderMinutes: number | null;
  lockedLevel: Record<string, Level>;
  hiddenGameIds: string[];
}

interface WorldProgress {
  lastAreaId: string;
  visitedAreaIds: string[];                          // AreaProgress
  discoveredObjectIds: string[];                     // DiscoveryProgress
  flags: string[];                                   // dấu ấn, ví dụ "garden-basket-full"
}

interface MiniGameProgress {
  completedByLevel: Record<Level, number>;
  currentLevel: Level;                               // intro, easy, medium, hard
  streakUnaided: number;                             // chỉ để chọn độ khó, không hiển thị
  streakMuchHelp: number;
}

type LearningStatus = "tried" | "completed-with-help" | "completed-independently"

interface RewardInventory { stickerIds: string[] }

interface SessionSummary { sessionId: string; gameId: string; day: string; outcome: "completed" | "exited" }
```

**Version 2** (P8-08) thêm mức `hard`. Migration từ version 1 chỉ thêm `hard: 0`, mọi tiến độ khác giữ nguyên.

Kỹ năng không có trong `learning` nghĩa là chưa chơi. `completed-independently` cần **ít nhất hai** phiên hoàn thành với `support: none`, theo [02 §7](02_PEDAGOGY_AND_LEARNING.md): đếm bằng `streakUnaided` của trò tương ứng. Trạng thái chỉ đi lên.

`MiniGameDefinition` là content trong code, **không** lưu.

## 3. Quan hệ và quyền sở hữu

```mermaid
erDiagram
  SAVE ||--|| SETTINGS : "parent sửa"
  SAVE ||--|| WORLD_PROGRESS : "progress sửa"
  SAVE ||--o{ MINIGAME_PROGRESS : "progress sửa"
  SAVE ||--o{ LEARNING_PROGRESS : "learning sửa"
  SAVE ||--|| REWARD_INVENTORY : "rewards sửa"
  SAVE ||--o{ SESSION_SUMMARY : "progress sửa"
  MINIGAME_PROGRESS }o--|| MINIGAME_DEFINITION : "gameId (content)"
  LEARNING_PROGRESS }o--|| SKILL : "skillId (content)"
```

Chỉ module sở hữu được sửa phần của mình, qua hàm thuần. Ngoại lệ: `currentLevel` và hai chuỗi `streak*` trong `MINIGAME_PROGRESS` do `learning` sửa, vì chúng là luật độ khó; flag dấu ấn do `rewards` bật. Chỉ `app` giữ `SaveData` và gọi `persistence`.

## 4. Khi nào lưu

Sau kết quả mini-game, khám phá mới, đổi khu, đổi cài đặt, và khi app xuống nền. Ghi tuần tự; đang ghi mà có thay đổi thì ghi bản mới nhất sau đó.

Một transaction: chép `current` (nếu hợp lệ) sang `backup`, rồi ghi `current`. Mất điện giữa chừng thì transaction bị hủy, bản cũ còn nguyên.

Trạng thái *giữa* mini-game không lưu: phiên ngắn, mở lại thì chơi lượt mới.

## 5. Đọc và phục hồi

```mermaid
flowchart TD
  A["Đọc current"] --> B{"Hợp lệ?"}
  B -->|"Có"| C{"schemaVersion"}
  C -->|"Bằng app"| OK["Dùng"]
  C -->|"Cũ hơn"| M["Migrate từng bước"] --> OK
  C -->|"Mới hơn app"| RO["Chơi trong bộ nhớ, KHÔNG ghi đè, báo Parent Mode"]
  B -->|"Không"| D{"backup hợp lệ?"}
  M -->|"Lỗi"| D
  D -->|"Có"| C2["Dùng backup"]
  D -->|"Không"| N["Tạo mới, báo Parent Mode"]
```

- **Kiểm tra hợp lệ:** hàm viết tay kiểm tra kiểu và miền giá trị. ID không còn trong content thì **giữ lại nhưng bỏ qua**, phòng khi content quay lại.
- **Trường tùy chọn hỏng** (ví dụ âm lượng ngoài 0..1): về mặc định, không bỏ cả save.
- **Dùng backup** thì ghi lại `current` ngay, để luôn có hai bản tốt.
- **Migrate:** `migrations[n]` đổi từ version n sang n+1, hàm thuần, có test với save mẫu. Bản gốc chỉ bị thay khi migrate xong.
- **IndexedDB không mở được** (lỗi hoặc quá 3 giây): chơi bình thường trong bộ nhớ, không ghi.
- Phần bắt buộc là `world`, `games`, `learning`, `rewards`: sai kiểu thì coi là save hỏng. `settings` và `recentSessions` hỏng thì tự sửa về mặc định.

## 6. Độ bền

- Gọi `navigator.storage.persist()` sau lần lưu đầu và hiện kết quả trong Parent Mode. Trình duyệt có thể từ chối; khi đó dữ liệu có thể bị xóa nếu máy hết chỗ.
- Gỡ app hoặc xóa dữ liệu app thì tiến độ mất; cập nhật bằng cách cài đè APK (DEC-018). Ghi rõ trong hướng dẫn cài.
- Xuất/nhập save bằng file: backlog.

## 7. Toàn vẹn

- `sessionId` đã có trong `recentSessions` thì bỏ qua kết quả.
- Sticker, flag, khám phá là tập hợp: thêm lại không tạo bản trùng.
- `schemaVersion` tăng mỗi khi đổi cấu trúc, kèm migration trong cùng thay đổi.

## 8. Không lưu

Tên, tuổi, ngày sinh, trường, ảnh, giọng nói, vị trí, sức khỏe, mã thiết bị, thời gian phản ứng, số lần sai từng câu. `day` chỉ là ngày, để phụ huynh xem hoạt động gần đây.

**Xóa toàn bộ:** xóa cả `current` và `backup`, về trạng thái lần đầu. Cài đặt âm lượng cũng về mặc định.
