import type { ReactNode } from "react";

/** Tranh nét 400 x 300. `regions` vẽ từ sau ra trước, mỗi vùng tô một màu; `details` nằm trên cùng và không chạm được. */
export interface Drawing {
  regions: Record<string, string>;
  details?: ReactNode;
}

const sun = "M345 25a28 28 0 1 0 .1 0z";
const wheel = (x: number) => <g key={x}><circle cx={x} cy="222" r="17" fill="#6b5b5b" /><circle cx={x} cy="222" r="5" fill="#ffffff" /></g>;

export const drawings: Record<string, Drawing> = {
  fish: {
    regions: {
      tail: "M110 150L35 85q-14 65 0 130z",
      fin: "M170 88q30-62 95-48q-14 26-6 56z",
      body: "M90 150q55-85 150-72q80 10 110 72q-30 62-110 72Q145 235 90 150z",
    },
    details: <><circle cx="290" cy="132" r="9" fill="#3b2f2f" /><path d="M300 172q-14 12-28 4M190 130q16 20 0 40M225 122q16 28 0 56" fill="none" /></>,
  },
  mushroom: {
    regions: {
      grass: "M0 235q100-25 200 0t200 0v65H0z",
      stem: "M155 160h90q-6 50 16 96q-60 18-122 0q22-46 16-96z",
      cap: "M55 165Q65 35 200 35t145 130Q200 200 55 165z",
    },
    details: <><circle cx="135" cy="110" r="16" fill="#ffffff" /><circle cx="205" cy="80" r="18" fill="#ffffff" /><circle cx="270" cy="125" r="16" fill="#ffffff" />
      <circle cx="185" cy="212" r="4" fill="#3b2f2f" /><circle cx="215" cy="212" r="4" fill="#3b2f2f" /><path d="M190 226q10 9 20 0" fill="none" /></>,
  },
  balloon: {
    regions: {
      left: "M200 20Q90 25 90 120q5 60 85 95Q125 115 200 20z",
      right: "M200 20q110 5 110 100q-5 60-85 95Q275 115 200 20z",
      middle: "M200 20Q125 115 175 215h50Q275 115 200 20z",
      basket: "M165 242h70l-8 46h-54z",
    },
    details: <path d="M178 216l-8 26M222 216l8 26" />,
  },
  house: {
    regions: {
      grass: "M0 250h400v50H0z",
      sun,
      wall: "M90 135h220v125H90z",
      roof: "M60 140L200 35l140 105z",
      door: "M165 180h56v80h-56z",
      window: "M243 165h48v48h-48z",
    },
    details: <><path d="M267 165v48M243 189h48" /><circle cx="210" cy="222" r="4" fill="#3b2f2f" /></>,
  },
  boat: {
    regions: {
      sun,
      sail: "M190 35v140H80z",
      "small-sail": "M212 65v110h90z",
      hull: "M60 190h280q-10 55-50 70H110q-40-15-50-70z",
      sea: "M0 240q25-16 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0v60H0z",
    },
    details: <path d="M201 25v165" />,
  },
  butterfly: {
    regions: {
      "left-wing": "M192 145Q170 30 95 35T60 120q20 50 132 35z",
      "right-wing": "M208 145Q230 30 305 35t35 85q-20 50-132 35z",
      "left-tail": "M192 158Q95 160 95 215t60 50q37-25 37-107z",
      "right-tail": "M208 158q97 2 97 57t-60 50q-37-25-37-107z",
      body: "M182 105q18-28 36 0v140q-18 28-36 0z",
    },
    details: <><path d="M192 88Q180 55 165 50M208 88q12-33 27-38" fill="none" /><circle cx="193" cy="110" r="3" fill="#3b2f2f" /><circle cx="207" cy="110" r="3" fill="#3b2f2f" /></>,
  },
  train: {
    regions: {
      sky: "M0 0h400v240H0z",
      ground: "M0 238h400v62H0z",
      chimney: "M52 85h40v45H52z",
      engine: "M35 128h110v80H35z",
      cabin: "M140 75h70v133h-70z",
      wagon: "M235 118h130v90H235z",
    },
    details: <><path d="M210 195h25" /><path d="M155 92h40v38h-40z" fill="#e8f6fc" />{[62, 112, 175, 268, 332].map(wheel)}</>,
  },
  cake: {
    regions: {
      wall: "M0 0h400v225H0z",
      table: "M0 222h400v78H0z",
      bottom: "M80 185h240v70H80z",
      middle: "M115 125h170v62H115z",
      top: "M150 75h100v52H150z",
      candle: "M182 28h36v48h-36z",
    },
    details: <><path d="M200 2q16 16 0 24q-16-8 0-24z" fill="#ffd23f" /><path d="M80 187q20 22 40 0t40 0t40 0t40 0t40 0t40 0" fill="none" /></>,
  },
  rocket: {
    regions: {
      sky: "M0 0h400v300H0z",
      flame: "M170 235h60q8 30-30 60q-38-30-30-60z",
      "left-fin": "M158 160l-55 80h62z",
      "right-fin": "M242 160l55 80h-62z",
      body: "M155 100h90v138h-90z",
      nose: "M155 102q5-65 45-90q40 25 45 90z",
      window: "M200 125a25 25 0 1 0 .1 0z",
    },
  },
  meadow: {
    regions: {
      sky: "M0 0h400v200H0z",
      "far-hill": "M0 175Q110 85 230 160t170-30v170H0z",
      "near-hill": "M0 235q120-70 240-15t160 0v80H0z",
      sun,
    },
  },
  beach: {
    regions: {
      sky: "M0 0h400v150H0z",
      sea: "M0 130h400v110H0z",
      sand: "M0 225q120-45 240-5t160-10v90H0z",
      sun,
    },
  },
  night: {
    regions: {
      sky: "M0 0h400v230H0z",
      moon: "M335 25a42 42 0 1 0 22 72a50 50 0 0 1-22-72z",
      mountain: "M0 230L110 90l80 85l70-65l140 120v10H0z",
      ground: "M0 225q200-35 400 0v75H0z",
    },
  },
};
