import type { ArtSet } from "./types";

const cloud = (x: number, y: number, s = 1) => (
  <path d="M0 40q-30 0-30-24t30-24q8-28 42-26t40 26q34-4 34 24t-32 24z" transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" />
);
const tree = (x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12 0v-70h24V0z" fill="#9b7048" />
    <circle cx="0" cy="-120" r="66" fill="#6db56a" />
    <circle cx="-36" cy="-88" r="42" fill="#7cc478" />
    <circle cx="36" cy="-90" r="42" fill="#62a95f" />
  </g>
);
const tuft = (x: number, y: number) => <path key={`${x}`} d={`M${x} ${y}q-4-16-12-20m12 20q0-20 4-26m-4 26q6-14 14-16`} fill="none" stroke="#79b56a" strokeWidth="5" />;
const base = (hill: string, ground: string) => (
  <>
    <rect width="1600" height="900" fill="#c4e8f7" />
    <circle cx="1420" cy="110" r="56" fill="#ffd970" />
    {cloud(210, 120, 1.2)}
    {cloud(1130, 90)}
    <path d="M0 470q200-150 430-60t420-20t420-10t330 70v200H0z" fill={hill} />
    <path d="M0 520q400-50 800-20t800 10v390H0z" fill={ground} />
  </>
);

export const scenery: ArtSet = {
  "bg-home-yard": [1600, 900, (
    <>
      {base("#a5d79a", "#c6e6a4")}
      {tree(300, 470, 1.15)}
      {tree(1360, 480, 1.25)}
      <path d="M480 190h640v325H480z" fill="#fff1d6" />
      <path d="M430 205L800 40l370 165z" fill="#e58a6f" />
      <path d="M560 150h70M970 150h70M760 120h80" stroke="#c96f56" strokeWidth="8" />
      <path d="M864 268h90v80h-90z" fill="#bfe3f2" />
      <path d="M909 268v80M864 308h90" stroke="#ffffff" strokeWidth="6" />
      <path d="M640 520q160-14 320 0q150 200 60 380H620q-60-180 20-380z" fill="#f0dfb4" />
      {[180, 460, 1120, 1420].map((x, i) => tuft(x, 640 + (i % 2) * 200))}
    </>
  )],
  "bg-carrot-garden": [1600, 900, (
    <>
      {base("#9fd394", "#c9e8a6")}
      {tree(130, 470, 1.1)}
      {tree(1540, 470, 1.2)}
      <g fill="#fff6e2" stroke="#d9c49a" strokeWidth="4">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${230 + i * 100} 500v-84l16-18l16 18v84z`} />)}
        <path d="M220 432h1160v14H220zM220 470h1160v14H220z" />
      </g>
      <ellipse cx="930" cy="700" rx="250" ry="62" fill="#b98a5c" />
      <ellipse cx="930" cy="690" rx="230" ry="46" fill="#c99b6a" />
      {[260, 560, 1240, 1400].map((x, i) => tuft(x, 660 + (i % 2) * 180))}
    </>
  )],
  "bg-little-village": [1600, 900, (
    <>
      {base("#a5d79a", "#cfe7ac")}
      <path d="M140 270h320v250H140z" fill="#ffe3e0" />
      <path d="M100 285L300 140l200 145z" fill="#7fa7d8" />
      <path d="M190 330h90v90h-90zM330 330h90v90h-90z" fill="#bfe3f2" />
      <path d="M860 230h460v285H860z" fill="#fff1d6" />
      <path d="M815 250L1090 90l275 160z" fill="#e6a257" />
      <path d="M1130 330h100v185h-100z" fill="#8f6a4c" />
      <circle cx="1212" cy="428" r="7" fill="#ffd970" />
      {tree(640, 440, 0.95)}
      <path d="M0 610q800-70 1600 0v150Q800 690 0 760z" fill="#ecdcb6" />
      {[90, 520, 900, 1250].map((x, i) => tuft(x, 830 + (i % 2) * 40))}
    </>
  )],
  "bg-pond-forest": [1600, 900, (
    <>
      {base("#8fc98a", "#bfe09a")}
      {tree(90, 480, 1.3)}
      {tree(220, 450, 1)}
      {tree(450, 460, 1.15)}
      {tree(720, 450, 1.3)}
      {tree(1080, 450, 1)}
      <path d="M1040 610q240-110 560-60v350H1010q-90-190 30-290z" fill="#8fd0e6" />
      <path d="M1075 640q210-90 525-50v310H1050q-70-160 25-260z" fill="#a9def0" />
      <path d="M1200 800q40-14 80 0M1380 720q40-14 80 0M1420 850q40-14 80 0" fill="none" stroke="#ffffff" strokeWidth="6" />
      <ellipse cx="1150" cy="765" rx="100" ry="24" fill="#7cc06d" />
      <g stroke="#5d9a55" strokeWidth="8"><path d="M1060 620v-90M1085 610v-110M1560 560v-90" /></g>
      <g fill="#9b7048"><ellipse cx="1060" cy="520" rx="9" ry="24" /><ellipse cx="1085" cy="490" rx="9" ry="24" /><ellipse cx="1560" cy="460" rx="9" ry="24" /></g>
      {[150, 480, 760].map((x) => tuft(x, 840))}
    </>
  )],
};
