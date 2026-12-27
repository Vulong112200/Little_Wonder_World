import type { ReactNode } from "react";
import { INK, type ArtSet } from "./types";

const carrot = (x: number, y: number, s = 1, turn = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <path d="M0-26q-16-18-22-10q8 4 14 14M0-26q0-28 0-30q12 8 4 30M4-24q12-20 22-12q-10 4-16 14" fill="#6db56a" />
    <path d="M-20-20q20-14 40 0q-2 40-20 66q-18-26-20-66z" fill="#f28c38" />
    <path d="M-12-2h12M2 14h10" strokeWidth="3" />
  </g>
);

const sign = (icon: ReactNode): ArtSet[string] => [160, 190, (
  <>
    <path d="M70 100h20v86H70z" fill="#a87b50" />
    <path d="M16 20h128v92H16z" fill="#f3d9a6" />
    {icon}
  </>
)];

const basket = (inside: ReactNode) => (
  <>
    <path d="M30 60q50-90 100 0" fill="none" stroke={INK} strokeWidth="14" />
    <path d="M30 60q50-90 100 0" fill="none" stroke="#c8955a" strokeWidth="7" />
    {inside}
    <path d="M14 62h132l-16 72H30z" fill="#dcae70" />
    <path d="M20 86h120M26 110h108M60 62l4 72M100 62l-4 72" fill="none" stroke="#b98443" strokeWidth="4" />
  </>
);

export const objects: ArtSet = {
  carrot: [80, 120, carrot(40, 62)],
  "house-door": [150, 210, (
    <>
      <path d="M10 206V70q0-60 65-60t65 60v136z" fill="#5b4638" />
      <circle cx="75" cy="120" r="22" fill="#ffffff" stroke="none" />
      <path d="M62 116q4-6 8 0M80 116q4-6 8 0M66 128q9 9 18 0" fill="none" strokeWidth="3" />
      <g data-part="door">
        <path d="M18 204V72q0-54 57-54t57 54v132z" fill="#6fae7f" />
        <circle cx="75" cy="66" r="18" fill="#ffe9ae" />
        <circle cx="112" cy="130" r="7" fill="#ffd970" />
      </g>
    </>
  )],
  "sticker-cabinet": [140, 160, (
    <>
      <path d="M12 12h116v136H12z" fill="#c99b6a" />
      <path d="M22 22h96v54H22zM22 84h96v54H22z" fill="#fff6e2" />
      <path d="M48 32l5 11l12 1l-9 8l3 12l-11-6l-11 6l3-12l-9-8l12-1z" fill="#ffd34f" strokeWidth="3" />
      <path d="M92 60q-22-14-12-24q8-4 12 5q4-9 12-5q10 10-12 24z" fill="#ef7f92" strokeWidth="3" />
      <circle cx="48" cy="112" r="14" fill="#7cc0e8" strokeWidth="3" />
      <path d="M92 96l16 28H76z" fill="#8ccf86" strokeWidth="3" />
    </>
  )],
  "library-sign": [150, 160, (
    <>
      <path d="M64 100h22v56H64z" fill="#a87b50" />
      <path d="M10 12h130v96H10z" fill="#bcd9f2" />
      <path d="M75 36q-22-14-44-4v52q22-10 44 4q22-14 44-4V32q-22-10-44 4z" fill="#ffffff" />
      <path d="M75 36v52M42 48q10-3 20 2M42 62q10-3 20 2M88 50q10-5 20-2M88 64q10-5 20-2" fill="none" strokeWidth="3" />
    </>
  )],
  "puzzle-table": [230, 180, (
    <>
      <path d="M40 90l-14 84M190 90l14 84" stroke={INK} strokeWidth="18" />
      <path d="M40 90l-14 84M190 90l14 84" stroke="#a87b50" strokeWidth="10" />
      <ellipse cx="115" cy="84" rx="106" ry="36" fill="#d9ab74" />
      <path d="M48 66h44v10q12-6 12 5t-12 5v12H48z" fill="#7cc0e8" />
      <path d="M126 62h42v34h-14q2 10-7 10t-7-10h-14z" fill="#ef8f9c" />
      <circle cx="115" cy="54" r="12" fill="#ffd34f" />
    </>
  )],
  "flower-pot": [150, 170, (
    <>
      <path d="M75 108V72" stroke="#5f9e58" strokeWidth="9" />
      <path d="M75 98q-28 0-32-20q28-2 32 20z" fill="#7cc478" />
      <g data-part="flower">
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="75" cy="26" r="17" fill="#f28ba0" transform={`rotate(${a} 75 48)`} />)}
        <circle cx="75" cy="48" r="14" fill="#ffd970" />
      </g>
      <path d="M34 104h82v18H34z" fill="#d57a50" />
      <path d="M42 122h66l-8 44H50z" fill="#e58a5f" />
    </>
  )],
  "carrot-patch": [340, 190, (
    <>
      <path d="M10 150q160-60 320 0q-20 36-160 36T10 150z" fill="#a97a4e" />
      {[60, 130, 210, 280].map((x, i) => <g key={x}>{carrot(x, 96 + (i % 2) * 14)}</g>)}
      <path d="M22 150q148-34 296 0q-20 26-148 26T22 150z" fill="#b98a5c" stroke="none" />
    </>
  )],
  basket: [160, 140, basket(null)],
  "basket-full": [160, 140, basket(<>{carrot(52, 44, 0.8, -24)}{carrot(80, 34, 0.8)}{carrot(108, 44, 0.8, 24)}</>)],
  "basket-messy": [230, 170, (
    <>
      <g transform="translate(50 20) rotate(-14 80 90)">{basket(null)}</g>
      <circle cx="30" cy="136" r="22" fill="#e4574c" />
      <path d="M12 130q18 10 36 0" fill="none" stroke="#ffffff" strokeWidth="5" />
      <path d="M182 120h40v32h-40z" fill="#6fa8dc" />
      <path d="M190 120v32" strokeWidth="4" />
    </>
  )],
  "basket-tidy": [160, 140, basket(
    <>
      <circle cx="56" cy="44" r="22" fill="#e4574c" />
      <path d="M38 38q18 10 36 0" fill="none" stroke="#ffffff" strokeWidth="5" />
      <path d="M84 24h34v44H84z" fill="#6fa8dc" />
    </>,
  )],
  "watering-can": [170, 170, (
    <>
      <path d="M132 160v-20q-14-2-16-16q16 0 16 16q2-18 18-18q-2 16-18 18" fill="#7cc478" data-part="sprout" />
      <g data-part="can">
        <path d="M22 62q-24 40 10 56" fill="none" strokeWidth="9" />
        <path d="M98 96l36-46l10 8l-42 62z" fill="#6fa8dc" />
        <path d="M124 44l26 20" strokeWidth="9" />
        <path d="M26 52h74v84H26z" fill="#7cc0e8" />
        <path d="M40 52q22-34 44 0" fill="none" strokeWidth="8" />
      </g>
      <g data-part="drops" fill="#7cc0e8" stroke="none" opacity="0"><circle cx="128" cy="90" r="6" /><circle cx="142" cy="104" r="6" /><circle cx="152" cy="86" r="6" /></g>
    </>
  )],
  doorbell: [150, 190, (
    <>
      <path d="M12 12h126v120H12z" fill="#5b4638" />
      <clipPath id="clip-window"><path d="M12 12h126v120H12z" /></clipPath>
      <g clipPath="url(#clip-window)"><g data-part="hidden" data-from="below">
        <circle cx="75" cy="100" r="30" fill="#ffffff" />
        <circle cx="65" cy="96" r="4" fill={INK} stroke="none" /><circle cx="85" cy="96" r="4" fill={INK} stroke="none" />
        <path d="M67 108q8 7 16 0" fill="none" strokeWidth="3" />
        <path d="M52 80l-6-24M98 80l6-24" stroke={INK} strokeWidth="16" /><path d="M52 80l-6-24M98 80l6-24" stroke="#ffffff" strokeWidth="9" />
      </g></g>
      <path d="M4 132h142v14H4z" fill="#ffffff" />
      <path d="M12 12h126v120H12z" fill="none" stroke="#ffffff" strokeWidth="9" />
      <path d="M57 168h36v0q0-20-18-20t-18 20z" fill="#ffd34f" /><path d="M50 170h50" strokeWidth="7" /><circle cx="75" cy="179" r="6" fill="#ffd34f" />
    </>
  )],
  mailbox: [140, 210, (
    <>
      <path d="M60 110h20v96H60z" fill="#a87b50" />
      <g data-part="hidden" data-from="below">
        <path d="M40 34h60v44H40z" fill="#ffffff" /><path d="M40 34l30 24l30-24" fill="none" strokeWidth="4" />
      </g>
      <path d="M14 118V84q0-28 28-28h56q28 0 28 28v34z" fill="#e4574c" />
      <path d="M34 82h72" strokeWidth="9" />
      <path d="M126 76h10V50" fill="none" stroke="#ffd34f" strokeWidth="9" />
    </>
  )],
  "animal-sign": [200, 210, (
    <>
      <path d="M50 130h18v76H50zM132 130h18v76h-18z" fill="#a87b50" />
      <path d="M12 12h176v128H12z" fill="#f3d9a6" />
      <path d="M36 72l30-28l30 28v44H36z" fill="#e58a6f" />
      <path d="M56 116V92h20v24" fill="#fff6e2" />
      <path d="M112 84q24-24 44 0l16-12v26l-16-12q-20 24-44-2z" fill="#7cc0e8" />
      <circle cx="126" cy="80" r="3" fill={INK} />
    </>
  )],
  frog: [180, 160, (
    <>
      <g data-part="jumper">
        <path d="M30 128q-24-14 0-44q20 20 24 44zM150 128q24-14 0-44q-20 20-24 44z" fill="#6db56a" />
        <ellipse cx="90" cy="98" rx="54" ry="38" fill="#8ccf6f" />
        <circle cx="62" cy="54" r="20" fill="#8ccf6f" /><circle cx="118" cy="54" r="20" fill="#8ccf6f" />
        <circle cx="62" cy="52" r="8" fill={INK} stroke="none" /><circle cx="118" cy="52" r="8" fill={INK} stroke="none" />
        <path d="M62 92q28 22 56 0" fill="none" strokeWidth="4" />
        <circle cx="50" cy="90" r="8" fill="#f7a8b4" stroke="none" /><circle cx="130" cy="90" r="8" fill="#f7a8b4" stroke="none" />
      </g>
    </>
  )],
  bush: [210, 170, (
    <>
      <g data-part="hidden" data-from="below">
        <path d="M58 90l-4-22l18 6l6-22l16 14l14-18l12 20l20-8l-2 24l18 8q-50 36-98-2z" fill="#8f6a4c" />
        <ellipse cx="105" cy="92" rx="30" ry="24" fill="#f3d9b4" />
        <circle cx="95" cy="88" r="4" fill={INK} stroke="none" /><circle cx="115" cy="88" r="4" fill={INK} stroke="none" /><circle cx="105" cy="98" r="5" fill={INK} stroke="none" />
      </g>
      <path d="M12 160q-14-46 32-52q10-34 48-20q40-22 62 16q50 2 42 56z" fill="#62a95f" />
      <g fill="#e4574c" stroke="none"><circle cx="54" cy="132" r="7" /><circle cx="110" cy="122" r="7" /><circle cx="160" cy="138" r="7" /></g>
    </>
  )],
  easel: [170, 200, (
    <>
      <path d="M85 12v170M48 132L24 192M122 132l24 60" stroke="#a87440" strokeWidth="11" />
      <path d="M18 26h134v106H18z" fill="#ffffff" />
      <path d="M36 112q16-40 34-14t30-26q18 10 34 40z" fill="#8bd07f" strokeWidth="4" />
      <circle cx="118" cy="52" r="12" fill="#ffd23f" strokeWidth="4" />
      <path d="M38 62q12-20 24 0q12-20 24 0" fill="none" stroke="#e4574c" strokeWidth="6" />
      <path d="M10 134h150v14H10z" fill="#d9a066" />
    </>
  )],
  palette: [120, 120, (
    <>
      <path d="M60 14C22 14 8 42 10 66c2 28 26 42 46 40c14-2 6-16 12-24c8-10 42 6 42-24C110 32 88 14 60 14z" fill="#e6b87a" />
      <g strokeWidth="3"><circle cx="38" cy="44" r="10" fill="#e4574c" /><circle cx="66" cy="33" r="10" fill="#ffd23f" /><circle cx="90" cy="50" r="10" fill="#4f93dc" /><circle cx="32" cy="74" r="10" fill="#5fb85a" /></g>
    </>
  )],
  rainbow: [260, 140, (
    <g fill="none" strokeWidth="15" strokeLinecap="butt">
      <path d="M18 132a112 112 0 0 1 224 0" stroke="#e4574c" /><path d="M33 132a97 97 0 0 1 194 0" stroke="#f59134" />
      <path d="M48 132a82 82 0 0 1 164 0" stroke="#ffd23f" /><path d="M63 132a67 67 0 0 1 134 0" stroke="#5fb85a" />
      <path d="M78 132a52 52 0 0 1 104 0" stroke="#4f93dc" /><path d="M93 132a37 37 0 0 1 74 0" stroke="#9468c9" />
    </g>
  )],
  "mark-picture": [80, 80, (
    <>
      <path d="M4 4h72v72H4z" fill="#d9ab74" /><path d="M13 13h54v54H13z" fill="#c4e8f7" />
      <path d="M13 50q26-16 54 0v17H13z" fill="#8ccf86" stroke="none" /><circle cx="54" cy="26" r="7" fill="#ffd34f" stroke="none" />
      <path d="M26 54V40l10-9l10 9v14z" fill="#e58a6f" strokeWidth="3" />
    </>
  )],
  "mark-animals": [300, 200, (
    <>
      <path d="M40 130q40-40 76 0l24-18v40l-24-18q-36 38-76-4z" fill="#f2a03d" /><circle cx="62" cy="124" r="5" fill={INK} />
      <path d="M190 150q30-30 56 0l18-14v30l-18-14q-26 28-56-2z" fill="#ef7f92" /><circle cx="206" cy="146" r="4" fill={INK} />
      <path d="M170 50q30-34 56-4l26-12l-14 26q-10 24-40 20q-26-4-28-30z" fill="#6fa8dc" /><path d="M170 50l-16 6l18 6z" fill="#ffd34f" /><circle cx="186" cy="48" r="4" fill={INK} />
    </>
  )],
  "sign-home-yard": sign(<><path d="M50 98V64l30-26l30 26v34z" fill="#fff1d6" /><path d="M42 68l38-34l38 34" fill="none" stroke="#e0694c" strokeWidth="10" /><path d="M72 98V76h16v22" fill="#6fae7f" /></>),
  "sign-carrot-garden": sign(carrot(80, 66, 0.72)),
  "sign-little-village": sign(<><path d="M30 98V66l22-18l22 18v32zM84 98V60l22-20l22 20v38z" fill="#ffe3e0" /><path d="M26 68l26-22l26 22M80 62l26-24l26 24" fill="none" stroke="#5f8fc9" strokeWidth="8" /></>),
  "sign-pond-forest": sign(<><path d="M52 90V72h10v18" fill="#a87b50" /><circle cx="57" cy="52" r="22" fill="#6db56a" /><path d="M78 88q12-10 24 0t26 0v12H78z" fill="#7cc0e8" /></>),
  hand: [100, 120, <path d="M38 62V18q0-10 9-10t9 10v32l24 6q12 4 10 16l-6 32q-2 10-12 10H48q-8 0-12-8L16 72q-4-9 4-12t18 14z" fill="#ffffff" />],
};
