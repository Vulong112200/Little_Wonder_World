import { INK, type ArtSet } from "./types";

// Hình thêm cho nội dung mức khó và vốn từ mở rộng.
const eye = (x: number, y: number) => <circle cx={x} cy={y} r="5" fill={INK} stroke="none" />;
const cheek = (x: number, y: number) => <circle cx={x} cy={y} r="7" fill="#f7a8b4" stroke="none" />;
const box = "M0 0h400v300H0z";

export const lessons: ArtSet = {
  // Đồ vật
  chair: [120, 120, <><path d="M34 12h52v46H34z" fill="#e58a6f" /><path d="M26 58h68v16H26z" fill="#d9ab74" /><path d="M32 74v36M88 74v36" strokeWidth="9" /></>],
  table: [120, 120, <><path d="M24 48v60M96 48v60" strokeWidth="10" /><path d="M8 34h104v16H8z" fill="#d9ab74" /></>],
  drum: [120, 120, <><path d="M16 46v46q44 26 88 0V46z" fill="#e4574c" /><path d="M16 58l22 40l22-38l22 38l22-40" fill="none" stroke="#ffe9ae" strokeWidth="5" /><ellipse cx="60" cy="46" rx="44" ry="16" fill="#fff6e2" /><path d="M36 12l22 30M88 10L68 40" strokeWidth="7" /></>],
  shirt: [120, 120, <path d="M42 14q18 16 36 0l34 22l-14 26l-14-8v54H36V54l-14 8L8 36z" fill="#7cc0e8" />],
  orange: [120, 120, <><circle cx="60" cy="66" r="44" fill="#f5a13d" /><path d="M60 24q18-18 34-8q-12 16-34 8z" fill="#6db56a" /><g fill="#d97f1e" stroke="none"><circle cx="42" cy="66" r="3" /><circle cx="60" cy="84" r="3" /><circle cx="78" cy="62" r="3" /></g></>],
  watermelon: [120, 120, <><path d="M8 40h104q-6 62-52 62T8 40z" fill="#5fa86b" /><path d="M20 40h80q-6 46-40 46T20 40z" fill="#ef6b6b" /><path d="M42 54v6M60 62v6M78 54v6" strokeWidth="6" /></>],
  sun: [120, 120, <><path d="M60 6v14M60 100v14M6 60h14M100 60h14M22 22l10 10M88 88l10 10M98 22L88 32M32 88L22 98" stroke="#e8a823" strokeWidth="8" /><circle cx="60" cy="60" r="32" fill="#ffd34f" /></>],
  star: [120, 120, <path d="M60 8l15 34l37 4l-28 25l8 37l-32-19l-32 19l8-37L8 46l37-4z" fill="#ffd34f" />],
  cloud: [120, 120, <path d="M32 90q-24 0-24-22t24-22q6-26 32-24t30 26q20 2 20 21t-22 21z" fill="#ffffff" />],
  tree: [120, 120, <><path d="M50 112V70h20v42z" fill="#9b7048" /><circle cx="60" cy="46" r="38" fill="#6db56a" /></>],

  // Con vật và nơi ở thêm
  ant: [120, 120, <><path d="M40 74l-14 26M58 78v26M76 74l16 26M30 42L16 18M38 40l4-24" fill="none" /><ellipse cx="88" cy="64" rx="24" ry="19" fill="#a5563a" /><circle cx="58" cy="64" r="14" fill="#b9664a" /><circle cx="32" cy="56" r="20" fill="#a5563a" /><circle cx="26" cy="52" r="5" fill="#ffffff" stroke="none" /><path d="M22 66q6 5 12 0" fill="none" strokeWidth="3" /></>],
  dog: [120, 120, <><path d="M30 110q-4-44 30-44t30 44z" fill="#e8c48f" /><path d="M28 26q-22 4-18 40q14 4 20-16zM92 26q22 4 18 40q-14 4-20-16z" fill="#9b7048" /><circle cx="60" cy="46" r="36" fill="#e8c48f" /><ellipse cx="60" cy="58" rx="17" ry="13" fill="#fff6e2" stroke="none" />{eye(47, 42)}{eye(73, 42)}<ellipse cx="60" cy="52" rx="7" ry="5" fill={INK} stroke="none" /><path d="M52 62q8 7 16 0" fill="none" strokeWidth="3" />{cheek(36, 56)}{cheek(84, 56)}</>],
  "home-anthill": [160, 130, <><path d="M8 122Q50 116 62 44q18-16 36 0q12 72 54 78z" fill="#c99b6a" /><ellipse cx="80" cy="44" rx="16" ry="8" fill="#5b4638" /><g fill="#5b4638" stroke="none"><circle cx="58" cy="92" r="5" /><circle cx="66" cy="84" r="4" /><circle cx="104" cy="104" r="5" /><circle cx="96" cy="98" r="4" /></g></>],
  "home-kennel": [160, 130, <><path d="M26 58h108v66H26z" fill="#e6b06a" /><path d="M10 62L80 10l70 52z" fill="#5f8fc9" /><path d="M56 124V92q0-24 24-24t24 24v32z" fill="#5b4638" /><path d="M66 48q-8-8 0-12q6 6 14 6t14-6q8 4 0 12q-14 6-28 0z" fill="#fff6e2" strokeWidth="3" /></>],
  "home-burrow": [160, 130, <><path d="M4 124Q10 40 80 36t76 88z" fill="#8ccf86" /><path d="M36 124q0-54 44-54t44 54z" fill="#a97a4e" /><path d="M50 124q0-40 30-40t30 40z" fill="#5b4638" /><path d="M30 60l-6-16M42 50l0-16M124 58l8-14" stroke="#5f9e58" strokeWidth="6" /></>],
  "home-cave": [160, 130, <><path d="M4 124L22 60L56 20l40-8l44 34l16 78z" fill="#9aa3ad" /><path d="M42 124q-4-64 38-64t38 64z" fill="#4a4550" /><path d="M56 36l14 10M116 44l-12 12M28 78l12 4" strokeWidth="4" /></>],

  // Thức ăn
  "food-grass": [120, 120, <><path d="M60 108Q20 90 14 40q30 14 46 68zM60 108Q54 60 62 12q22 40-2 96zM60 108q8-50 46-66q2 48-46 66z" fill="#7cc478" /></>],
  "food-nut": [120, 120, <><path d="M26 52q0 48 34 58q34-10 34-58z" fill="#c98a4b" /><path d="M18 54q0-30 42-30t42 30q-42 12-84 0z" fill="#8f6a4c" /><path d="M60 24V10" strokeWidth="8" /></>],
  "food-grain": [120, 120, <g fill="#f2cf63" strokeWidth="4">{[[40, 40], [76, 34], [58, 62], [28, 74], [90, 68], [48, 92], [78, 94]].map(([x, y], i) => <ellipse key={`${x}`} cx={x} cy={y} rx="8" ry="14" transform={`rotate(${i * 34} ${x} ${y})`} />)}</g>],
  "food-bone": [120, 120, <path d="M34 48q-20 2-20-14t16-14q2-14 16-8t6 20l24 24q14-10 24 2t-6 20q2 16-12 18t-14-16z" fill="#fff6e2" />],
  "food-worm": [120, 120, <><path d="M16 84q18-40 34-8t32-8q6-14 16-22" fill="none" stroke={INK} strokeWidth="28" /><path d="M16 84q18-40 34-8t32-8q6-14 16-22" fill="none" stroke="#f0a0a8" strokeWidth="19" />{eye(94, 42)}<path d="M98 54q5 2 8-3" fill="none" strokeWidth="3" /></>],

  "shape-rectangle": [100, 100, <path d="M4 26h92v48H4z" fill="#8ccf86" />],

  // Tranh ghép 4:3, các mảnh phải khác nhau rõ
  "pic-bus": [400, 300, <><path d={box} fill="#c4e8f7" stroke="none" /><path d="M0 220h400v80H0z" fill="#b9b2a6" /><path d="M20 260h60M170 280h60M320 260h60" stroke="#ffffff" strokeWidth="8" /><circle cx="50" cy="52" r="28" fill="#ffd34f" /><path d="M20 220V150h36v70z" fill="#ffe3e0" /><path d="M74 110q0-22 22-22h196q34 0 40 50v92H74z" fill="#ffb03a" /><path d="M94 108h46v50H94zM156 108h46v50h-46zM218 108h38v50h-38z" fill="#ffffff" /><path d="M270 108h30q14 20 16 50h-46z" fill="#e6f5fb" /><circle cx="128" cy="232" r="26" fill="#5b5560" /><circle cx="274" cy="232" r="26" fill="#5b5560" /><path d="M362 220v-60" strokeWidth="9" stroke="#9b7048" /><circle cx="362" cy="140" r="28" fill="#6db56a" /></>],
  "pic-fish": [400, 300, <><path d={box} fill="#8fd0e6" stroke="none" /><path d="M0 256q100-30 200 0t200-6v50H0z" fill="#f3dca4" /><path d="M96 160q90-104 190-14l60-46v128l-60-46q-94 82-190-22z" fill="#f2a03d" /><path d="M170 112q24 46 0 94M220 104q22 56 0 108" fill="none" stroke="#ffffff" strokeWidth="12" /><circle cx="134" cy="148" r="10" fill={INK} stroke="none" /><path d="M116 178q12 10 26 2" fill="none" /><g fill="#e6f5fb"><circle cx="66" cy="110" r="12" /><circle cx="44" cy="70" r="16" /><circle cx="78" cy="34" r="9" /></g><path d="M330 272q-14-30 4-56M356 268q12-26-2-50" fill="none" stroke="#5f9e58" strokeWidth="10" /><path d="M50 262l10-20l12 20l20 4l-16 14H46l-14-14z" fill="#ef7f92" /></>],
  "pic-snowman": [400, 300, <><path d={box} fill="#bcd9f2" stroke="none" /><path d="M0 232q200-40 400 0v68H0z" fill="#ffffff" /><circle cx="200" cy="212" r="62" fill="#ffffff" /><circle cx="200" cy="112" r="44" fill="#ffffff" /><path d="M160 74h80M176 74V34h48v40z" fill="#5b5560" strokeWidth="9" /><circle cx="186" cy="106" r="6" fill={INK} stroke="none" /><circle cx="214" cy="106" r="6" fill={INK} stroke="none" /><path d="M200 116l34 8l-34 6z" fill="#f28c38" /><path d="M162 148q38 20 76 0l4 16q-42 20-84 0z" fill="#e4574c" /><path d="M140 200L84 160M260 200l58-42" strokeWidth="8" stroke="#8f6a4c" /><path d="M30 250l34-90l34 90z" fill="#6db56a" /><path d="M318 246l26-64l26 64z" fill="#5f9e58" /><circle cx="352" cy="56" r="26" fill="#ffd34f" /><g fill="#ffffff" stroke="none"><circle cx="60" cy="50" r="7" /><circle cx="120" cy="90" r="7" /><circle cx="282" cy="66" r="7" /></g></>],

  // Căn phòng của Cô Vịt, 800 x 500. Vị trí các chỗ để đồ ở content/minigames/find-objects.ts.
  "duck-room": [800, 500, <>
    <path d="M4 4h792v492H4z" fill="#fff1d6" />
    <path d="M4 380h792v116H4z" fill="#e6c08a" />
    <path d="M330 40h140v110H330z" fill="#c4e8f7" /><path d="M400 40v110M330 95h140" stroke="#ffffff" strokeWidth="8" />
    <path d="M70 250v220M370 250v220" stroke={INK} strokeWidth="24" /><path d="M70 250v220M370 250v220" stroke="#b98443" strokeWidth="14" />
    <path d="M40 226h360v28H40z" fill="#d9ab74" />
    <path d="M450 270h160v200H450z" fill="#8f6a4c" /><path d="M450 270h160v200H450z" fill="none" stroke={INK} strokeWidth="26" /><path d="M450 270h160v200H450z" fill="none" stroke="#7cc0e8" strokeWidth="16" />
  </>],
};
