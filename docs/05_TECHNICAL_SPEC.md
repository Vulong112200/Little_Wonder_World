# 05. Technical Specification

> Căn cứ: DEC-002, 005, 007–011. Dữ liệu lưu: [11](11_DATA_AND_PERSISTENCE.md). Các lựa chọn trong file này là **[ĐỀ XUẤT KỸ THUẬT]** trừ khi dẫn DEC. Mã nguồn dưới đây là contract minh họa; code hiện có tới đâu xem [06](06_ROADMAP_AND_ACCEPTANCE.md).

## 1. Stack

| Thành phần | Chọn | Lý do |
|---|---|---|
| UI + cảnh | React, SVG, CSS | DEC-005, DEC-011 |
| Ngôn ngữ | TypeScript strict | Contract và content có kiểu |
| Build | Vite | DEC-005 |
| CSS | CSS Modules | Có sẵn trong Vite, không thêm dependency |
| Đóng gói, offline | APK tự viết: `android/`, `scripts/build-apk.mjs` (DEC-018). Bản trình duyệt dùng service worker: `scripts/sw.js`, `scripts/pwa.js` | Vỏ WebView mỏng, công cụ sẵn có của Android SDK; không thêm dependency |
| Lưu trữ | IndexedDB, wrapper nhỏ tự viết | Chỉ cần get/put một bản save |
| Audio | HTMLAudioElement cho voice/music; Web Audio cho SFX nếu cần | Đơn giản, đủ dùng |
| Animation | CSS, Web Animations API | Có sẵn, chạy ngoài React render |
| State | React `useReducer`/context, reducer thuần | Không cần thư viện state |
| Test | Vitest; `node:test` + DevTools Protocol trên Edge/Chrome có sẵn | Unit; luồng trên bản build thật, không thêm dependency |

Phiên bản đã cài: xem `package.json` (ghim chính xác). TypeScript giữ dưới 6.1 vì `typescript-eslint` chưa hỗ trợ bản mới hơn. Không dùng `vite-plugin-pwa`, Testing Library, Playwright; muốn thêm thì phải duyệt.

## 2. Đánh giá stack cũ

| Nhu cầu | Đáp ứng? |
|---|---|
| Android tablet, offline | Có, qua APK bọc web: file nằm sẵn trong app (DEC-018). Phải thử thật ở Phase 1 |
| Chạm, di chuyển, animation nhẹ | Có, với cảnh nhỏ. Kiểm chứng ở gate Phase 2 |
| Vẽ Adventure 2D | DOM + SVG/CSS. So sánh với Canvas, PixiJS, Phaser: [ADR-0001](adr/0001-adventure-rendering.md) |
| Audio | Có; phải có cú chạm đầu tiên trước khi phát |
| Mini-game độc lập | Có, lazy module + registry |
| Lưu cục bộ | Có; trình duyệt có thể xóa khi máy thiếu chỗ nên xin `navigator.storage.persist()` |
| Mở rộng nội dung | Có, nhờ content dạng dữ liệu |

Kết luận: giữ stack, **không thêm engine**.

## 3. Module

```mermaid
flowchart TD
  app["app<br/>Application Shell + Session Host"]
  adv["adventure<br/>domain + view"]
  lib["library"]
  par["parent"]
  rt["minigames/runtime + registry"]
  games["minigames/games/*"]
  kit["minigames/kit"]
  learn["learning"]
  prog["progress"]
  rew["rewards"]
  aud["audio"]
  per["persistence"]
  ast["assets"]
  con["content"]
  ui["ui"]

  app --> adv & lib & par & rt
  app --> learn & prog & rew & per & aud & ast
  app --> con & ui
  rt --> games & con & ui
  adv --> ui
  lib --> ui
  par --> con & ui
  games --> kit & con & ui
  kit --> ui
  adv --> con
  lib --> con
  lib -->|"danh sách trò từ registry"| rt
  learn --> con
  rew --> con
  aud --> ast
```

Mũi tên nghĩa là "được phụ thuộc vào". Mọi module được import kiểu dữ liệu từ `contracts`. Những gì không có mũi tên là **không được phép**, và `npm run lint` chặn theo bảng trong `scripts/boundaries.js`. `parent` và `minigames/runtime` đọc `content` để lấy chữ giao diện. Cần thêm hướng mới thì sửa sơ đồ này và bảng đó cùng lúc, kèm lý do.

| Module (`src/`) | Trách nhiệm | Không được |
|---|---|---|
| `app` | Khởi động, điều hướng, vòng đời màn hình, viewport, error boundary, **session host** | Chứa luật chơi |
| `adventure` | World state, cảnh, di chuyển, tương tác, NPC, khám phá | Biết bên trong mini-game; tự lưu tiến độ |
| `content` | Định nghĩa thế giới, khu, vật, nhân vật, thoại, nội dung trò, sticker, kỹ năng | Chứa logic chạy |
| `minigames/runtime` | Registry, vòng đời, khung UI chung, tạo kết quả, dọn dẹp | Biết nơi mở; lưu dữ liệu |
| `minigames/games/*` | Luật và hình của từng trò | Import `adventure`, `progress`, `rewards`, `persistence`, trò khác |
| `minigames/kit` | Hook dùng chung cho các trò: lượt chơi, thang hỗ trợ, kéo phụ | Luật của một trò cụ thể |
| `library` | Liệt kê, nhóm, mở trò, hiện sticker | Có implementation trò riêng |
| `learning` | Kỹ năng, trạng thái tiếp xúc, chọn độ khó | Kết luận về năng lực trẻ |
| `progress` | Tiến độ thế giới và mini-game, lịch sử phiên ngắn | Ghi IndexedDB trực tiếp |
| `rewards` | Luật sticker và dấu ấn | Ngẫu nhiên, theo thời lượng |
| `audio` | Voice, SFX, music, âm lượng, tạm dừng | Bị bỏ qua: không module nào tự tạo `Audio` |
| `persistence` | Đọc/ghi save, version, migrate, phục hồi | Biết ý nghĩa gameplay |
| `assets` | Manifest, preload, fallback | |
| `parent` | Parent Mode | Nằm trong luồng của bé |
| `ui` | Nút, thẻ, khung, token | Biết gameplay |

`learning`, `progress`, `rewards` là hàm thuần trên dữ liệu save.

## 4. Cấu trúc thư mục

```text
src/
  app/                 App.tsx, navigation.ts, sessionHost.ts, ErrorBoundary.tsx
  contracts/           kiểu dùng chung; không có logic
  adventure/
    domain/            world.ts, movement.ts, geometry.ts, interaction.ts   (không React, không DOM)
    view/              SceneView.tsx, ActorView.tsx, ObjectView.tsx         (thay được)
  minigames/
    runtime/           registry.ts, MiniGameFrame.tsx, lifecycle.ts
    games/             count-carrots/ find-objects/ jigsaw-puzzle/ animal-homes/
  library/  learning/  progress/  rewards/  parent/
  audio/  persistence/  assets/  ui/
  content/
    world/             areas/*.ts, characters.ts
    minigames/         <gameId>.ts
    skills.ts  stickers.ts
    locales/vi/        text.ts (textId -> câu)
public/assets/         images/ audio/vi/ audio/sfx/ audio/music/ fonts/
tests/e2e/
```

Chỉ tạo thư mục khi task cần. Unit test đặt cạnh file: `movement.test.ts`.

## 5. Adventure Engine

### 5.1 Ranh giới logic và phần vẽ

```mermaid
flowchart LR
  T["Chạm"] --> V["view: đổi sang tọa độ thế giới"]
  V -->|"WorldIntent"| D["domain: reducer + movement"]
  D -->|"WorldState mới"| V
  D -->|"WorldEffect"| H["app: audio, session host, progress"]
```

View chỉ nhận dữ liệu và gửi intent. Domain không biết pixel, DOM hay React. Ranh giới này là **kiểu dữ liệu**, không cần lớp trừu tượng "renderer" khi mới có một cách vẽ.

```ts
interface Point { x: number; y: number }            // tọa độ thế giới, khung 1600 x 900

type WorldIntent =
  | { type: "tapGround"; at: Point }
  | { type: "tapObject"; objectId: string }
  | { type: "arrived"; moveId: number };

interface Move { id: number; from: Point; to: Point; startedAt: number; durationMs: number }

interface WorldState {
  areaId: string;
  position: Point;                                  // vị trí khi đứng yên
  move: Move | null;
  pendingObjectId: string | null;                   // tương tác khi tới nơi
}

type WorldEffect =
  | { type: "objectReacted"; objectId: string; reaction: Reaction }
  | { type: "npcSpoke"; objectId: string; lineId: string; activityObjectId?: string }
  | { type: "activityOffered"; objectId: string; gameId: string }
  | { type: "areaEntered"; areaId: string }
  | { type: "screenRequested"; screen: "library" | "stickers" };
```

### 5.2 Di chuyển

- `movement.ts` là controller thuần: `startMove(state, to, now)`, `positionAt(move, now)`. Thời gian được truyền vào nên test được không cần trình duyệt.
- Đi theo **đường thẳng**. `walkArea` là đa giác lồi nên đường thẳng giữa hai điểm trong vùng luôn hợp lệ, không cần pathfinding. Điểm ngoài vùng được đưa về điểm gần nhất trên biên.
- Đổi hướng: lấy `positionAt(now)` làm điểm đầu mới, tăng `move.id`. `arrived` mang `moveId` cũ bị bỏ qua, nên không mở nhầm hoạt động.
- View chạy một animation `transform` cho mỗi `Move` bằng Web Animations API. React chỉ render khi *bắt đầu* và *kết thúc* di chuyển, **không** theo frame.
- App xuống nền: kết thúc move tại đích khi quay lại.

Giới hạn đã biết: khu có vật cản giữa đường cần waypoint; thêm khi có khu như vậy.

### 5.3 Tọa độ và viewport

- Cảnh 1600 × 900, co giãn đều cho vừa màn hình; phần dư là nền trang trí.
- `screenToWorld` nằm trong view, là nơi duy nhất đổi tọa độ.
- Portrait: giữ nguyên cảnh, co theo chiều rộng, thanh nút ở phần trống. Mini-game sắp xếp lại theo container.
- Vùng chạm trong cảnh tối thiểu **128 đơn vị** thế giới, tương ứng 64 CSS px khi cảnh co còn 0,5. Màn hẹp hơn 800 CSS px thì view phóng vùng chạm để giữ 64 px.
- Vật chạm được là `<button>` thật với nhãn, đặt trên lớp SVG trang trí.

### 5.4 Content của thế giới

```ts
interface AreaDefinition {
  id: string;
  titleId: string;
  backgroundAssetId: string;
  walkArea: Point[];                                // đa giác lồi
  spawn: Point;
  objects: WorldObject[];
  hints: { lineId: string; targetObjectId: string }[];
  marks: { flag: string; assetId: string; position: Point; size: { w: number; h: number } }[]; // dấu ấn
}

interface WorldObjectBase {
  id: string; labelId: string; assetId: string;
  position: Point; hitSize: { w: number; h: number }; standAt: Point;
}

type WorldObject = WorldObjectBase & (
  | { kind: "prop"; reactions: Reaction[]; stickerId?: string }
  | { kind: "npc"; characterId: string; lineIds: string[]; activityObjectId?: string; after?: { flag: string; lineIds: string[] } }
  | { kind: "activity"; gameId: string; invitationLineId: string; completedFlag: string }
  | { kind: "exit"; toAreaId: string; arriveAt: Point }
  | { kind: "screen"; screen: "library" | "stickers" }
);

interface Reaction { animation: string; lineId?: string; sfxId?: string }

interface CharacterDefinition { id: string; nameId: string; assetId: string }
```

**Kiểm tra content bằng test** (`content.test.ts`): ID không trùng; mọi tham chiếu tồn tại; `walkArea` lồi; `spawn`, `standAt`, `arriveAt` nằm trong vùng; vùng chạm ≥ 128 và không chồng nhau; mọi khu đi được về `home-yard`; mỗi trò đăng ký có đúng một vật `activity` và có trong Library.

## 6. Mini-game Runtime

```ts
type Level = "intro" | "easy" | "medium" | "hard"; // danh sách LEVELS trong contracts/save.ts
type Support = "none" | "some" | "much";
type SkillArea = "vietnamese" | "math" | "logic" | "discovery" | "english" | "creativity";

interface MiniGameDefinition {
  id: string;
  titleId: string;
  skillArea: SkillArea;
  skillIds: Record<Level, string[]>;                // chỉ kỹ năng thật sự luyện ở mức đó
  ageRange: [number, number];
  estimatedMinutes: number;
  thumbnailAssetId: string;
  hostAssetId: string;                              // nhân vật nhờ bé
  backgroundAssetId: string;                        // cảnh của khu, vẽ nhạt
  instructionLineId: string;
  load: () => Promise<{ default: React.ComponentType<MiniGameProps> }>;
}

interface MiniGameProps {
  level: Level;
  paused: boolean;
  instructionLineId: string | null;                 // chỉ có ở lần chơi đầu, kèm làm mẫu
  audio: AudioPort;                                 // speak, playSfx, stopVoice
  onRoundComplete: (round: { support: Support }) => void;
  onFinish: () => void;
}

type LaunchSource =
  | { from: "adventure"; objectId: string }
  | { from: "library" };

interface MiniGameResult {
  sessionId: string;
  gameId: string;
  outcome: "completed" | "exited";
  level: Level;
  roundsCompleted: number;
  support: Support;                                 // luật ở docs/10 §2
}
```

- Trò chơi chỉ báo từng lượt và lúc xong. Runtime tạo `MiniGameResult`, nên trò không thể tự chế kết quả.
- Giảm chuyển động áp bằng CSS toàn cục (`data-motion` trên `<html>`), nên trò chơi không cần biết.
- `LaunchSource` chỉ nằm trong session host, **không** có trong `MiniGameProps`.
- Trò chơi unmount là phải dọn hết timer/listener; Runtime dừng voice và giải phóng asset của trò.

### Luồng mở từ hai nơi

```mermaid
sequenceDiagram
  participant C as Adventure hoặc Library
  participant H as Session Host
  participant L as Learning
  participant R as Runtime + trò chơi
  participant S as Progress, Learning, Rewards
  participant P as Persistence
  C->>H: launch(gameId, source)
  H->>L: pickLevel(gameId)
  H->>R: mount(definition, level, sessionId)
  R-->>H: MiniGameResult
  H->>S: applyResult(save, result)
  S-->>H: save mới + phần thưởng mới
  H->>P: ghi (không chặn UI)
  H->>C: resume(source, kết quả, phần thưởng mới)
```

- Adventure: về đúng khu và vị trí, bật dấu ấn, NPC nói một câu.
- Library: về đúng chỗ đang xem. Dấu ấn trong thế giới vẫn được bật.
- `sessionId` đã áp dụng thì bỏ qua, nên báo kết quả hai lần không cộng hai lần.
- Chỉ một phiên tại một thời điểm; lệnh launch thứ hai bị bỏ qua (bé chạm liên tục).

## 7. Learning, Progress, Rewards

```ts
applyResult(save: SaveData, result: MiniGameResult, skillIds: string[], day: string): { save: SaveData; newStickerIds: string[] } // app/sessionHost.ts
pickLevel(save: SaveData, gameId: string): Level
```

`applyResult` gọi lần lượt progress → learning → rewards, rồi host ghi **một lần**. Nhờ vậy tiến độ và phần thưởng không lệch nhau. Luật: phần thưởng [04 §7](04_GAME_DESIGN.md), độ khó [10 §4](10_MINIGAMES.md).

## 8. Audio, asset, offline

**Audio**
- `speak(lineId)` dừng câu đang nói rồi phát câu mới. Không bao giờ có hai voice cùng lúc. Nó trả về Promise xong khi đã yên lặng; mini-game chờ Promise này rồi mới sang lượt, nên lời khen không bị cắt. `replay()` phát lại câu gần nhất.
- Khi có voice, music giảm âm lượng. Ba âm lượng độc lập.
- App xuống nền (`visibilitychange`): dừng tất cả.
- Thiếu file voice: hiện phụ đề ngắn và gợi ý hình, không crash. Không tự dùng TTS (DEC-004).

**Asset**
- Tham chiếu bằng `assetId`/`lineId`, không ghi đường dẫn trong component. `assets/manifest.ts` là nơi ánh xạ duy nhất, kèm nguồn và license.
- Preload asset của khu hiện tại trước khi hiện, của khu kề bên khi rảnh.
- Ảnh lỗi thì hiện hình thay thế, vẫn chạm được. Quy ước file: [12 §6](12_UX_AUDIO_AND_ASSETS.md).

**Offline**
- Precache toàn bộ app, content và asset. Không CDN, không font từ xa, không API.
- Bản mới tải ngầm và chỉ kích hoạt ở lần mở sau, **không** reload giữa lúc chơi.
- Hiện "Sẵn sàng chơi offline" trong Parent Mode khi precache xong.
- Không tuyên bố chạy offline trước khi test chế độ máy bay trên tablet thật.

## 9. Ngân sách hiệu năng

Ngưỡng vẽ thế giới và cách đo: [ADR-0001](adr/0001-adventure-rendering.md) (nguồn duy nhất). Ngoài ra:

| Chỉ số | Mục tiêu đề xuất |
|---|---|
| Mở app từ cache tới màn hình Bắt đầu | ≤ 3 giây |
| Mở mini-game đã cache | ≤ 1 giây |
| JS ban đầu (gzip) | ≤ 200 KB; mỗi trò tải riêng |
| Tổng precache bản đầu | ≤ 60 MB |

Quy tắc: chỉ animate `transform`/`opacity`; nền phức tạp dùng WebP thay SVG nhiều node; tối đa 5 animation môi trường cùng lúc.

## 10. Lỗi

| Lỗi | Xử lý |
|---|---|
| Trò chơi crash hoặc không nạp được | Error boundary của Runtime, trả `exited`, về nơi gọi |
| Lỗi trong cảnh | Error boundary của app: lời mời "Chơi tiếp", chạm thì về `home-yard` |
| Lưu thất bại | Chơi tiếp với dữ liệu trong bộ nhớ, thử lại ở lần lưu sau, báo trong Parent Mode |
| Content sai | Test chặn trước khi build |

Bé không bao giờ thấy mã lỗi hay stack trace. Log chỉ ở console máy, không gửi đi đâu.

## 11. Quy ước

- ID content: `kebab-case`, ổn định. Component: `PascalCase.tsx`. Logic: `camelCase.ts`.
- ID kỹ năng: `<lĩnh-vực>.<tên>`.
- Mỗi module export qua `index.ts`; không import sâu vào module khác. Luật ESLint `boundaries/imports` chặn các hướng bị cấm ở mục 3, kể cả `import type` và `import()` động. File test được miễn để đối chiếu nhiều module.
- Chữ hiển thị lấy qua `textId`; câu có voice dùng chung ID với audio.
- State: thế giới ở reducer của Adventure; trạng thái trong lượt ở trò chơi; dữ liệu bền vững chỉ ở `SaveData` do app giữ.
- Thêm interface khi có hai cách hiện thực thật; không dựng framework cho tương lai.

## 12. Script

Đã có: `dev`, `build`, `preview`, `typecheck`, `lint`, `test`, `check` (chạy lần lượt typecheck, lint, test, build). `test:e2e` build rồi chạy `tests/e2e/`; cần Edge hoặc Chrome, đường dẫn khác thì đặt `BROWSER_PATH`.
