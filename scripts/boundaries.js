// Ranh giới module theo docs/05_TECHNICAL_SPEC.md §3. Sửa bảng này thì sửa sơ đồ ở đó.
// Không dùng no-restricted-imports vì luật đó bỏ sót import() động, cách registry nạp mini-game.
// ponytail: không thấy import.meta.glob; thêm vào khi có chỗ dùng.
import path from "node:path";

// Module -> các module được import. Mọi module đều được import `contracts`.
const ALLOWED = {
  app: ["adventure", "library", "parent", "minigames/runtime", "learning", "progress", "rewards",
    "persistence", "audio", "assets", "content", "ui"],
  adventure: ["adventure/domain", "content", "ui"],
  "adventure/domain": ["content"],
  library: ["content", "minigames/runtime", "ui"],
  parent: ["content", "ui"],
  "minigames/runtime": ["minigames/games", "content", "ui"],
  "minigames/games": ["minigames/kit", "content", "ui"],
  "minigames/kit": ["ui"],
  learning: ["content"],
  progress: [],
  rewards: ["content"],
  audio: ["assets"],
  persistence: [],
  assets: [],
  content: [],
  ui: [],
  contracts: [],
};

/** id phân biệt từng trò; rest là phần đường dẫn nằm bên trong module. */
function moduleOf(segments) {
  const size = segments[0] === "minigames" || segments.slice(0, 2).join("/") === "adventure/domain" ? 2 : 1;
  const key = segments.slice(0, size).join("/");
  const idSize = key === "minigames/games" ? 3 : size;
  return { key, id: segments.slice(0, idSize).join("/"), rest: segments.slice(idSize) };
}

function problem(fileSegments, source, targetSegments) {
  // File ngay dưới src/ (main.tsx) thuộc app.
  const from = fileSegments.length === 1 ? moduleOf(["app"]) : moduleOf(fileSegments);
  if (!Object.hasOwn(ALLOWED, from.key)) return `Module "${from.key}" chưa khai báo trong scripts/boundaries.js.`;

  if (!targetSegments) {
    return from.key === "adventure/domain" ? `adventure/domain phải thuần TypeScript, không import "${source}".` : null;
  }
  const to = moduleOf(targetSegments);
  if (from.id === to.id) return null;
  if (to.key !== "contracts" && !ALLOWED[from.key].includes(to.key)) {
    return `"${from.id}" không được import "${to.id}" (docs/05_TECHNICAL_SPEC.md §3).`;
  }
  // adventure và adventure/domain là một module nên được import thẳng file của nhau.
  const isPublic = to.rest.length === 0 || /^index(\.tsx?)?$/.test(to.rest.join("/"));
  if (!isPublic && to.key !== "adventure/domain") return `Import "${to.id}" qua index.ts, không import sâu.`;
  return null;
}

const rule = {
  meta: { type: "problem", schema: [] },
  create(context) {
    const src = path.join(context.cwd, "src");
    const segmentsOf = (file) => path.relative(src, file).split(path.sep);

    function check(node) {
      if (!node.source) return; // export không có "from"
      const source = node.source.value;
      if (typeof source !== "string") {
        context.report({ node, message: "import() phải dùng chuỗi cố định để kiểm tra được ranh giới." });
        return;
      }
      if (source.startsWith("/")) {
        context.report({ node, message: "Dùng đường dẫn tương đối, không dùng đường dẫn tuyệt đối." });
        return;
      }
      const target = source.startsWith(".")
        ? segmentsOf(path.resolve(path.dirname(context.filename), source))
        : null;
      const message = problem(segmentsOf(context.filename), source, target);
      if (message) context.report({ node, message });
    }

    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
      TSImportType: check,
    };
  },
};

export default { rules: { imports: rule } };
