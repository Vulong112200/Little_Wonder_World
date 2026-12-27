import type { ReactNode } from "react";
import { INK, type ArtSet } from "./types";

const eye = (x: number, y: number) => <circle cx={x} cy={y} r="5" fill={INK} stroke="none" />;

// Mỗi màu đi kèm một hoa văn riêng để không phải phân biệt chỉ bằng màu (docs/12 §4).
const PAINTS: Record<string, [fill: string, pattern: ReactNode]> = {
  red: ["#e4574c", <path key="p" d="M0 30h120M0 60h120M0 90h120" stroke="#ffffff" strokeWidth="8" />],
  blue: ["#4f93d8", [[30, 34], [62, 26], [92, 40], [40, 66], [74, 60], [30, 94], [62, 92], [94, 80]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#ffffff" stroke="none" />)],
  yellow: ["#ffd34f", null],
};
const BODIES: Record<string, [outline: string, extra: ReactNode]> = {
  ball: ["M60 14a46 46 0 1 0 .1 0z", null],
  fish: ["M12 62q34-44 72-6l26-20v52l-26-20q-38 38-72-6z", eye(34, 56)],
  butterfly: ["M60 60q-44-52-50-14q0 24 26 24q-22 8-14 26q18 16 38-24q20 40 38 24q8-18-14-26q26 0 26-24q-6-38-50 14z", <path key="b" d="M60 44v50M60 44l-12-18M60 44l12-18" fill="none" strokeWidth="6" />],
};
const painted: ArtSet = Object.fromEntries(
  Object.entries(BODIES).flatMap(([body, [outline, extra]]) =>
    Object.entries(PAINTS).map(([paint, [fill, pattern]]) => {
      const clip = `clip-${body}-${paint}`;
      return [`${body}-${paint}`, [120, 120, (
        <>
          <clipPath id={clip}><path d={outline} /></clipPath>
          <path d={outline} fill={fill} />
          <g clipPath={`url(#${clip})`}>{pattern}</g>
          <path d={outline} fill="none" />
          {extra}
        </>
      )]] as const;
    }),
  ) as [string, ArtSet[string]][],
);

const picture = (content: ReactNode): ArtSet[string] => [400, 300, (
  <>
    <rect width="400" height="300" fill="#c4e8f7" stroke="none" />
    {content}
  </>
)];

export const things: ArtSet = {
  ...painted,
  ball: painted["ball-red"]!,
  butterfly: painted["butterfly-blue"]!,
  fish: [120, 120, <><path d={BODIES.fish![0]} fill="#f2a03d" />{eye(34, 56)}<path d="M52 50q8 12 0 24" fill="none" strokeWidth="4" /></>],
  apple: [120, 120, <><path d="M60 36q-46-20-46 24q4 48 32 48q14-6 28 0q28 0 32-48q0-44-46-24z" fill="#e4574c" /><path d="M60 36q0-18 8-26" fill="none" strokeWidth="6" /><path d="M66 24q16-18 30-6q-12 16-30 6z" fill="#6db56a" /></>],
  banana: [120, 120, <path d="M24 16q-2 70 78 72q10 2 6 12q-94 22-98-78q4-10 14-6z" fill="#ffd34f" />],
  egg: [120, 120, <path d="M60 12q-36 24-36 62q4 34 36 34t36-34q0-38-36-62z" fill="#fff3dc" />],
  flower: [120, 120, <><path d="M60 112V60" stroke="#5f9e58" strokeWidth="8" /><path d="M60 100q24 0 28-18q-24-2-28 18z" fill="#7cc478" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="60" cy="20" r="15" fill="#f28ba0" transform={`rotate(${a} 60 42)`} />)}<circle cx="60" cy="42" r="13" fill="#ffd970" /></>],
  book: [120, 120, <><path d="M22 14h70q8 0 8 8v84H30q-8 0-8-8z" fill="#6fa8dc" /><path d="M22 96q0-8 8-8h70v18H30q-8 0-8-10z" fill="#ffffff" /><path d="M46 36h32v18H46z" fill="#fff6c9" /></>],
  key: [120, 120, <path d="M36 14a24 24 0 1 0 .1 0zM36 28a10 10 0 1 1-.1 0zM52 54l8-8l50 50l-10 10l-10-10l-8 8l-8-8l8-8z" fill="#ffd34f" fillRule="evenodd" />],
  clock: [120, 120, <><path d="M34 102l-10 12M86 102l10 12" strokeWidth="8" /><circle cx="60" cy="62" r="46" fill="#ef8f9c" /><circle cx="60" cy="62" r="34" fill="#ffffff" /><path d="M60 40v22l14 10" fill="none" strokeWidth="6" /></>],
  boat: [120, 120, <><path d="M60 78V12l38 58H60" fill="#ffffff" /><path d="M52 24L24 70h28z" fill="#ffd34f" /><path d="M8 80h104l-18 28H26z" fill="#e4574c" /></>],
  bus: [120, 120, <><path d="M10 30q0-8 8-8h84q8 0 8 8v60H10z" fill="#ffb03a" /><path d="M20 34h22v22H20zM49 34h22v22H49zM78 34h22v22H78z" fill="#c4e8f7" /><circle cx="34" cy="92" r="12" fill="#5b5560" /><circle cx="86" cy="92" r="12" fill="#5b5560" /></>],
  plane: [120, 120, <><path d="M12 62q8-14 30-14h50q18 2 18 12t-18 12H30q-14 0-18-10z" fill="#ffffff" /><path d="M54 62h22l-26 44H36zM54 48l-14-32h12l24 32zM14 60L6 34h12l14 18z" fill="#6fa8dc" /><circle cx="94" cy="58" r="4" fill={INK} stroke="none" /></>],
  // Con vật và nơi ở
  bird: [120, 120, <><path d="M50 98v14M66 98v14" stroke="#ef8f2f" strokeWidth="5" /><path d="M20 58q8-40 44-36q36 4 34 44q-4 34-40 34q-34-4-38-42z" fill="#6fa8dc" /><path d="M56 62q26-10 40 12q-24 18-40-12z" fill="#4f82bd" /><path d="M20 48L4 56l18 8z" fill="#ffd34f" />{eye(38, 46)}</>],
  bee: [120, 120, <><ellipse cx="50" cy="34" rx="16" ry="24" fill="#e6f5fb" transform="rotate(-20 50 34)" /><ellipse cx="78" cy="34" rx="16" ry="24" fill="#e6f5fb" transform="rotate(20 78 34)" /><ellipse cx="62" cy="72" rx="44" ry="30" fill="#ffd34f" /><path d="M58 43v58M78 46v52" strokeWidth="11" />{eye(34, 66)}<path d="M28 80q6 5 12 0" fill="none" strokeWidth="3" /></>],
  chicken: [120, 120, <><path d="M50 98v14M70 98v14" stroke="#ef8f2f" strokeWidth="5" /><path d="M34 20q2-14 10-6q4-12 12-2q10-6 8 8z" fill="#e4574c" /><path d="M24 40q4-26 28-24q22 2 24 28q24 0 34-18q8 74-52 74q-40-4-34-60z" fill="#ffffff" /><path d="M24 38L8 46l16 8z" fill="#ffb03a" /><path d="M20 56q-2 14 8 12z" fill="#e4574c" />{eye(42, 38)}</>],
  squirrel: [120, 120, <><path d="M70 108q50 0 44-54q-4-42-34-38q24 20 6 44q-20 18-16 48z" fill="#c9793e" /><ellipse cx="52" cy="86" rx="24" ry="26" fill="#d98b4e" /><path d="M26 30l2-20l16 10zM58 20l12-14l4 20z" fill="#d98b4e" /><circle cx="46" cy="44" r="28" fill="#d98b4e" /><ellipse cx="50" cy="90" rx="12" ry="16" fill="#fff3dc" stroke="none" />{eye(36, 42)}{eye(56, 42)}<path d="M42 54q4 4 8 0" fill="none" strokeWidth="3" /></>],
  cow: [120, 120, <><path d="M26 22q-12-6-8-16q14 0 20 14zM94 22q12-6 8-16q-14 0-20 14z" fill="#f3d9a6" /><path d="M26 34L4 40q4 16 22 12zM94 34l22 6q-4 16-22 12z" fill="#ffffff" /><path d="M26 28q34-18 68 0v44q0 38-34 38T26 72z" fill="#ffffff" /><path d="M64 20q30-2 30 12v22q-26 2-30-34z" fill="#5b5560" stroke="none" /><ellipse cx="60" cy="88" rx="32" ry="22" fill="#f7b6c2" />{eye(42, 50)}<circle cx="78" cy="50" r="5" fill="#ffffff" stroke="none" />{eye(50, 88)}{eye(70, 88)}</>],
  "home-pond": [160, 130, <><path d="M8 40q72-40 144 0v78H8z" fill="#8fd0e6" /><path d="M26 64q12-10 24 0t24 0M80 94q12-10 24 0t24 0" fill="none" stroke="#ffffff" strokeWidth="6" /><path d="M126 118q-10-30 4-50M136 118q6-24-2-38" fill="none" stroke="#5f9e58" strokeWidth="7" /></>],
  "home-nest": [160, 130, <><path d="M0 104q80-10 160-30" fill="none" stroke={INK} strokeWidth="18" /><path d="M0 104q80-10 160-30" fill="none" stroke="#9b7048" strokeWidth="10" /><ellipse cx="64" cy="48" rx="13" ry="17" fill="#e6f5fb" /><ellipse cx="92" cy="48" rx="13" ry="17" fill="#e6f5fb" /><path d="M24 54h108q-6 46-54 46T24 54z" fill="#c8955a" /><path d="M34 66l38 12M60 60l40 24M94 60l26 12" strokeWidth="4" stroke="#8f6a3c" /><path d="M130 66q4-26 26-22q0 22-26 22z" fill="#7cc478" /></>],
  "home-hive": [160, 130, <><path d="M80 0v14" strokeWidth="9" /><path d="M52 14h56q30 26 22 60q-8 44-50 48q-42-4-50-48q-8-34 22-60z" fill="#f2b84b" /><path d="M36 40h88M28 66h104M36 94h88" stroke="#c98a22" strokeWidth="6" /><circle cx="80" cy="80" r="15" fill="#5b4638" /></>],
  "home-coop": [160, 130, <><path d="M20 58h120v66H20z" fill="#f3d9a6" /><path d="M8 62L80 10l72 52z" fill="#d86f5c" /><path d="M58 124V84q22-22 44 0v40z" fill="#5b4638" /><path d="M58 124l-26 6M36 58v66M124 58v66" strokeWidth="4" /></>],
  "home-tree-hole": [160, 130, <><path d="M44 128q12-60 4-128h64q-8 68 6 128z" fill="#a87b50" /><ellipse cx="80" cy="66" rx="20" ry="26" fill="#5b4638" /><path d="M48 24q-30-24-46-4q14 26 46 4zM112 30q30-26 46-6q-14 26-46 6z" fill="#7cc478" /></>],
  "home-barn": [160, 130, <><path d="M16 56h128v70H16z" fill="#d86f5c" /><path d="M6 60L36 22L80 6l44 16l30 38z" fill="#8f6a4c" /><path d="M52 126V74h56v52z" fill="#5b4638" /><path d="M52 126q28-30 56 0z" fill="#f3d27a" /><path d="M66 34h28v18H66z" fill="#ffffff" /></>],
  // Hình cơ bản
  "shape-circle": [100, 100, <circle cx="50" cy="50" r="44" fill="#ef7f92" />],
  "shape-square": [100, 100, <path d="M10 10h80v80H10z" fill="#6fa8dc" />],
  "shape-triangle": [100, 100, <path d="M50 8l44 82H6z" fill="#ffd34f" />],
  // Tranh ghép 4:3, các mảnh phải khác nhau rõ
  "pic-house": picture(<><circle cx="330" cy="60" r="30" fill="#ffd34f" /><path d="M0 210q200-50 400 0v90H0z" fill="#8ccf86" /><path d="M120 250V140h150v110z" fill="#fff1d6" /><path d="M96 146l99-86l99 86z" fill="#e58a6f" /><path d="M170 250v-60h48v60z" fill="#6fae7f" /><path d="M48 250v-50h14v50z" fill="#9b7048" /><circle cx="55" cy="170" r="38" fill="#6db56a" />{[320, 350, 380].map((x) => <circle key={x} cx={x} cy={250} r="10" fill="#f28ba0" />)}</>),
  "pic-boat": picture(<><circle cx="60" cy="60" r="32" fill="#ffd34f" /><path d="M280 70q-24 0-24-18t24-18q8-20 32-18t30 20q26 0 26 18t-26 16z" fill="#ffffff" /><path d="M0 200q50-20 100 0t100 0t100 0t100 0v100H0z" fill="#6fb7e0" /><path d="M206 180V60l80 110h-80" fill="#ffffff" /><path d="M192 80l-58 90h58z" fill="#ffd34f" /><path d="M100 186h210l-34 50H134z" fill="#e4574c" /><path d="M30 250q18-16 34 0l12-8v20l-12-8q-16 14-34-4z" fill="#f2a03d" /></>),
  "pic-tree": picture(<><path d="M0 230q200-40 400 0v70H0z" fill="#8ccf86" /><path d="M180 250V150h40v100z" fill="#9b7048" /><circle cx="200" cy="100" r="78" fill="#6db56a" /><g fill="#e4574c"><circle cx="160" cy="90" r="12" /><circle cx="210" cy="60" r="12" /><circle cx="240" cy="110" r="12" /></g><path d="M40 240q10-50 40-40q30 4 20 40z" fill="#ffffff" /><path d="M56 204l-4-40M76 200l4-40" stroke={INK} strokeWidth="16" /><path d="M56 204l-4-40M76 200l4-40" stroke="#ffffff" strokeWidth="8" /><path d="M310 250v-40" stroke="#5f9e58" strokeWidth="8" /><circle cx="310" cy="196" r="20" fill="#f28ba0" /><circle cx="350" cy="60" r="24" fill="#ffd34f" /></>),
};
