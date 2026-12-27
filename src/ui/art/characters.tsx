import { INK, type ArtSet } from "./types";

const face = (x: number, y: number, gap = 22) => (
  <>
    <circle cx={x - gap} cy={y} r="6" fill={INK} stroke="none" />
    <circle cx={x + gap} cy={y} r="6" fill={INK} stroke="none" />
    <circle cx={x - gap - 14} cy={y + 16} r="8" fill="#f7a8b4" stroke="none" />
    <circle cx={x + gap + 14} cy={y + 16} r="8" fill="#f7a8b4" stroke="none" />
  </>
);

export const characters: ArtSet = {
  hedgehog: [160, 180, (
    <>
      <path d="M80 22l14 18 18-12 6 21 22-5-1 22 20 4-9 19 14 14-16 13 8 19-20 5 2 20-21-2-5 18H48l-5-18-21 2 2-20-20-5 8-19-16-13 14-14-9-19 20-4-1-22 22 5 6-21 18 12z" transform="translate(6 6) scale(0.93)" fill="#8f6a4c" />
      <ellipse cx="58" cy="168" rx="17" ry="9" fill="#f3d3ae" />
      <ellipse cx="102" cy="168" rx="17" ry="9" fill="#f3d3ae" />
      <ellipse cx="80" cy="112" rx="44" ry="50" fill="#f3d3ae" />
      {face(80, 98, 18)}
      <ellipse cx="80" cy="110" rx="8" ry="6" fill={INK} stroke="none" />
      <path d="M72 121q8 9 16 0" fill="none" strokeWidth="3" />
      <path d="M36 56q4-34 48-32q42 0 42 28q-44 18-90 4z" fill="#d9486a" />
      <path d="M82 24l4-14" />
      <path d="M124 128l26-34" stroke="#b98443" strokeWidth="7" /><path d="M146 98l9-15 3 11z" fill="#4f93dc" strokeWidth="3" />
      <circle cx="122" cy="130" r="9" fill="#f3d3ae" />
    </>
  )],
  rabbit: [160, 220, (
    <>
      <g fill="#ffffff">
        <ellipse cx="60" cy="45" rx="15" ry="42" transform="rotate(-8 60 45)" />
        <ellipse cx="100" cy="45" rx="15" ry="42" transform="rotate(8 100 45)" />
        <ellipse cx="60" cy="207" rx="22" ry="11" />
        <ellipse cx="100" cy="207" rx="22" ry="11" />
        <circle cx="128" cy="172" r="13" />
      </g>
      <path d="M44 205q-6-70 36-70t36 70z" fill="#6fb7e0" />
      <ellipse cx="42" cy="162" rx="11" ry="20" fill="#ffffff" transform="rotate(25 42 162)" />
      <ellipse cx="118" cy="162" rx="11" ry="20" fill="#ffffff" transform="rotate(-25 118 162)" />
      <ellipse cx="60" cy="48" rx="6" ry="27" fill="#f7b6c2" stroke="none" transform="rotate(-8 60 45)" />
      <ellipse cx="100" cy="48" rx="6" ry="27" fill="#f7b6c2" stroke="none" transform="rotate(8 100 45)" />
      <ellipse cx="80" cy="106" rx="52" ry="44" fill="#ffffff" />
      {face(80, 102)}
      <path d="M75 113h10l-5 6z" fill="#e07a8b" stroke="none" />
      <path d="M70 123q5 6 10 0q5 6 10 0" fill="none" strokeWidth="3" />
    </>
  )],
  cat: [160, 200, (
    <>
      <path d="M118 180q36-8 26-52" fill="none" stroke={INK} strokeWidth="18" />
      <path d="M118 180q36-8 26-52" fill="none" stroke="#f5b461" strokeWidth="10" />
      <path d="M40 192q-6-74 40-74t40 74z" fill="#f5b461" />
      <ellipse cx="80" cy="166" rx="20" ry="24" fill="#fff3dc" stroke="none" />
      <path d="M34 62L36 14L70 36zM126 62L124 14L90 36z" fill="#f5b461" />
      <ellipse cx="80" cy="74" rx="54" ry="46" fill="#f5b461" />
      <path d="M80 30v16M64 33l3 12M96 33l-3 12" stroke="#c97c2b" strokeWidth="6" />
      {face(80, 72)}
      <path d="M75 82h10l-5 6z" fill="#e07a8b" stroke="none" />
      <path d="M70 92q5 6 10 0q5 6 10 0M40 82l-20-4M40 90l-20 4M120 82l20-4M120 90l20 4" fill="none" strokeWidth="3" />
    </>
  )],
  bear: [190, 240, (
    <>
      <circle cx="48" cy="38" r="22" fill="#a9764a" />
      <circle cx="142" cy="38" r="22" fill="#a9764a" />
      <path d="M32 232q-10-108 63-108t63 108z" fill="#a9764a" />
      <path d="M56 232v-64h78v64z" fill="#5fa86b" />
      <path d="M62 170l-6-36M128 170l6-36" stroke="#5fa86b" strokeWidth="9" />
      <circle cx="95" cy="80" r="62" fill="#a9764a" />
      <ellipse cx="95" cy="100" rx="28" ry="21" fill="#ecd0a8" stroke="none" />
      {face(95, 74, 26)}
      <ellipse cx="95" cy="91" rx="10" ry="7" fill={INK} stroke="none" />
      <path d="M85 106q10 9 20 0" fill="none" strokeWidth="4" />
      <path d="M36 40q59-46 118 0l14 6q-73-18-146 0z" fill="#f3d27a" />
    </>
  )],
  duck: [160, 200, (
    <>
      <path d="M56 190h22M92 190h22M66 172v18M102 172v18" stroke="#ef8f2f" strokeWidth="8" />
      <path d="M28 128q-20-8-18-26q48 4 70 4q50 0 50 36t-52 36q-48 0-50-50z" fill="#fff6c9" />
      <path d="M48 132q26-10 44 6q-8 28-40 16z" fill="#ffe58a" />
      <circle cx="92" cy="66" r="42" fill="#fff6c9" />
      <path d="M126 64q32 2 30 12q-8 10-34 6z" fill="#ef8f2f" />
      <circle cx="104" cy="58" r="6" fill={INK} stroke="none" />
      <circle cx="98" cy="78" r="8" fill="#f7a8b4" stroke="none" />
      <path d="M50 54q-6-40 40-42q36 0 40 28q-40-8-80 14z" fill="#d86f8c" />
      <circle cx="58" cy="44" r="9" fill="#ffffff" />
    </>
  )],
  turtle: [200, 150, (
    <>
      <path d="M40 116h30v24H44zM116 116h30v24h-26z" fill="#a8cf7a" />
      <circle cx="166" cy="70" r="28" fill="#a8cf7a" />
      <path d="M18 118q0-90 72-90t72 90z" fill="#5f9e58" />
      <path d="M90 28v90M50 50l22 68M130 50l-22 68" fill="none" stroke="#3f7a42" strokeWidth="5" />
      <path d="M10 118h160" stroke="#d9b877" strokeWidth="12" />
      <circle cx="174" cy="64" r="6" fill={INK} stroke="none" />
      <circle cx="160" cy="80" r="7" fill="#f7a8b4" stroke="none" />
      <path d="M172 82q8 4 14-3" fill="none" strokeWidth="3" />
    </>
  )],
};
