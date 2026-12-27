import { useId } from "react";
import styles from "./style.module.css";

/* Hand-coded caricature: short textured hair, straight thick brows, short beard, black tee, white lanyard. */
const INK = "#17201b";
const SKIN = "#eebd97";
const SHADE = "#d99a72";
const HAIR = "#2b211c";
const TEE = "#252a28";

// Deterministic jitter so the pencil strokes are the same on every render
const rand = (i) => {
  const x = Math.sin(i * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const hairStrokes = Array.from({ length: 58 }, (_, i) => {
  const t = i / 57;
  const x = 204 + t * 192;
  const lean = (t - 0.5) * 34;
  const base = 146 - Math.sin(t * Math.PI) * 12 - rand(i) * 18;
  const len = 14 + rand(i + 90) * 15;
  return `M${x} ${base} q${lean * 0.2} ${-len * 0.6} ${lean} ${-len}`;
}).join("");

const beardStrokes = Array.from({ length: 120 }, (_, i) => {
  const a = Math.PI * (0.03 + 0.94 * rand(i));
  const r = 0.79 + rand(i + 200) * 0.14;
  const x = 300 + Math.cos(a) * 90 * r;
  const y = 312 + Math.sin(a) * 88 * r;
  return `M${x} ${y} l${(x - 300) * 0.05 + rand(i + 9) * 3} ${4 + rand(i + 50) * 3}`;
}).join("");

const teeStrokes = Array.from({ length: 34 }, (_, i) => {
  const x = 176 + rand(i) * 240;
  const y = 480 + rand(i + 40) * 240;
  return `M${x} ${y} l${16 + rand(i + 7) * 22} ${-22 - rand(i + 3) * 18}`;
}).join("");

const Limb = ({ d, w = 50, color }) => (
  <>
    <path d={d} stroke={INK} strokeWidth={w + 8} />
    <path d={d} stroke={color} strokeWidth={w} />
  </>
);

const Arm = ({ sleeve, forearm }) => (
  <>
    <Limb d={forearm} w={36} color={SKIN} />
    <Limb d={sleeve} w={52} color={TEE} />
  </>
);

const OpenHand = ({ x, y, rot = 0, flip }) => {
  const fingers = ["M-17 -14 L-27 -50", "M-5 -20 L-9 -62", "M8 -20 L11 -60", "M19 -13 L29 -47", "M-20 8 L-46 -10"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}>
      {fingers.map((d) => <path key={d} d={d} stroke={INK} strokeWidth="23" />)}
      <circle r="31" fill={SKIN} stroke={INK} strokeWidth="4" />
      {fingers.map((d) => <path key={d} d={d} stroke={SKIN} strokeWidth="15" />)}
      <path d="M-14 8 q12 12 27 3" stroke={SHADE} strokeWidth="3" />
    </g>
  );
};

/* Fingers wrapped around a prop; draw it after the prop */
const Grip = ({ x, y, rot = 0 }) => {
  const fingers = ["M-20 -27 H16", "M-22 -9 H20", "M-22 9 H19", "M-19 26 H13"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {fingers.map((d) => <path key={d} d={d} stroke={INK} strokeWidth="24" />)}
      {fingers.map((d) => <path key={d} d={d} stroke={SKIN} strokeWidth="17" />)}
    </g>
  );
};

const RestArm = ({ right }) => (
  <g transform={right ? "translate(600 0) scale(-1 1)" : undefined}>
    <Arm forearm="M142 570 Q126 650 146 740" sleeve="M184 486 Q152 520 144 578" />
  </g>
);

const UpperArm = ({ right }) => (
  <g transform={right ? "translate(600 0) scale(-1 1)" : undefined}>
    <Arm forearm="M112 408 Q50 340 92 236" sleeve="M206 486 Q156 460 118 414" />
  </g>
);

const Pencil = () => (
  <g transform="translate(94 216) rotate(-14)">
            <path d="M-12 56 V-84 L0 -112 L12 -84 V56z" fill="#f0b429" stroke={INK} strokeWidth="5" />
            <path d="M-12 -84 L0 -112 L12 -84z" fill={SKIN} stroke={INK} strokeWidth="5" />
            <path d="M-12 40 h24 v18 q-12 8 -24 0z" fill="#d6453d" stroke={INK} strokeWidth="5" />
          </g>
);

const Robot = () => (
  <g transform="translate(508 122)">
            <path d="M0 -50 V-72" stroke={INK} strokeWidth="5" />
            <circle cy="-78" r="9" fill="#d6453d" stroke={INK} strokeWidth="4" />
            <path d="M-24 28 h48 l6 34 h-60z" fill="#aebbb3" stroke={INK} strokeWidth="5" />
            <path d="M-28 38 L-50 22 M28 38 L50 16" stroke={INK} strokeWidth="8" />
            <rect x="-46" y="-50" width="92" height="76" rx="22" fill="#fff" stroke={INK} strokeWidth="5" />
            <rect x="-34" y="-34" width="68" height="42" rx="14" fill={INK} />
            <path d="M-22 -10 q7 -10 14 0 M8 -10 q7 -10 14 0" stroke="#7fe0a3" strokeWidth="5" />
          </g>
);

const Mug = () => (
  <>
    <path d="M534 430 q46 -4 42 32 q-4 30 -46 26" stroke={INK} strokeWidth="19" />
            <path d="M534 430 q46 -4 42 32 q-4 30 -46 26" stroke="#fff" strokeWidth="9" />
            <path d="M452 404 h84 l-6 92 q-2 12 -14 12 h-44 q-12 0 -14 -12z" fill="#fff" stroke={INK} strokeWidth="5" />
            <ellipse cx="494" cy="405" rx="42" ry="10" fill="#6d432b" stroke={INK} strokeWidth="5" />
  </>
);

const HeldBadge = ({ rot, color }) => (
  <g transform={`translate(521 392) rotate(${rot})`}>
    <path d="M-9 0 L0 104 L9 0" stroke={INK} strokeWidth="15" />
    <path d="M-9 0 L0 104 L9 0" stroke="#fff" strokeWidth="8" />
    <rect x="-37" y="104" width="74" height="96" rx="10" fill={color} stroke={INK} strokeWidth="5" />
    <path d="M-12 118 h24" stroke={INK} strokeWidth="7" />
    <path d="M-18 150 h36 M-18 170 h22" stroke={INK} strokeWidth="5" />
  </g>
);

const poses = {
  /* Six arms: one person plus AI, building everything at once */
  everything: {
    hideBadge: true,
    viewBox: "-60 0 720 748",
    waist: 730, // hidden behind the laptop, so nothing hangs below the desk
    back: (
      <>
        <g className={styles.busyA}>
          <UpperArm />
          <Pencil />
          <Grip x={92} y={220} rot={-14} />
        </g>
        <g className={styles.busyB}>
          <UpperArm right />
          <OpenHand x={508} y={222} rot={4} flip />
          <Robot />
        </g>
      </>
    ),
    arms: (
      <>
        <g className={styles.busyB}>
          <Limb d="M132 572 Q42 566 40 470" w={36} color={SKIN} />
          <g transform="translate(40 388) rotate(-9)">
            <rect x="-50" y="-96" width="100" height="192" rx="18" fill="#fff" stroke={INK} strokeWidth="5" />
            <rect x="-40" y="-84" width="80" height="168" rx="9" fill="#d8ebd4" />
            {["#f0b429", "#d6453d", "#3d7bd9", "#8a4fc7", "#17201b", "#2f7d4f"].map((c, i) => (
              <rect key={c} x={-31 + (i % 2) * 34} y={-72 + Math.floor(i / 2) * 36} width="27" height="27" rx="8" fill={c} />
            ))}
          </g>
          <Grip x={18} y={446} rot={-9} />
        </g>
        <g className={styles.busyA}>
          <Limb d="M468 576 Q560 580 550 500" w={36} color={SKIN} />
          <g transform="translate(42 0)">
            <Mug />
            <Grip x={474} y={468} rot={-3} />
          </g>
        </g>
        <Limb d="M184 486 Q150 520 136 566" w={52} color={TEE} />
        <Limb d="M416 486 Q452 520 466 566" w={52} color={TEE} />
        <Limb d="M150 628 Q140 676 190 694" w={36} color={SKIN} />
        <Limb d="M450 628 Q460 676 410 694" w={36} color={SKIN} />
        <Limb d="M196 540 Q158 580 150 624" w={48} color={TEE} />
        <Limb d="M404 540 Q442 580 450 624" w={48} color={TEE} />
        <path d="M176 566 q0 -14 14 -14 h220 q14 0 14 14 l12 148 h-272z" fill="#cfd8d2" stroke={INK} strokeWidth="5" />
        <path d="M150 714 h300 l-10 20 h-280z" fill="#aebbb3" stroke={INK} strokeWidth="5" />
        {/* desk, so he can stand anywhere on the page */}
        <path d="M-40 741 Q150 735 300 741 T640 739" stroke={INK} strokeWidth="8" />
        <path d="M278 662 v-48 l22 30 l22 -30 v48" stroke={INK} strokeWidth="8" />
        <g className={styles.busyA}><Grip x={174} y={682} rot={8} /></g>
        <g className={styles.busyB}><g transform="translate(600 0) scale(-1 1)"><Grip x={174} y={682} rot={8} /></g></g>
      </>
    ),
  },
  wave: {
    arms: (
      <>
        <RestArm />
        <g className={styles.wave}>
          <Limb d="M470 566 Q520 520 520 424" w={36} color={SKIN} />
          <OpenHand x={521} y={388} rot={8} flip />
        </g>
        <Limb d="M416 486 Q452 520 466 562" w={52} color={TEE} />
      </>
    ),
  },
  /* Pencil in one hand, robot in the other */
  tools: {
    viewBox: "0 0 600 740",
    back: (
      <>
        <g className={styles.busyA}>
          <UpperArm />
          <Pencil />
          <Grip x={92} y={220} rot={-14} />
        </g>
        <g className={styles.busyB}>
          <UpperArm right />
          <OpenHand x={508} y={222} rot={4} flip />
          <Robot />
        </g>
      </>
    ),
  },
  /* Every badge from every job, in one fist */
  badges: {
    viewBox: "0 0 690 740",
    hideBadge: true,
    arms: (
      <>
        <RestArm />
        <Limb d="M470 566 Q520 520 520 424" w={36} color={SKIN} />
        <g className={styles.dangle}>
          <HeldBadge rot={-36} color="#fff" />
          <HeldBadge rot={-10} color="#8fc7a3" />
          <HeldBadge rot={-23} color="#f6c344" />
        </g>
        <Grip x={521} y={388} />
        <Limb d="M416 486 Q452 520 466 562" w={52} color={TEE} />
      </>
    ),
  },
  coffee: {
    viewBox: "0 0 640 740",
    arms: (
      <>
        <RestArm />
        <g className={styles.busyA}>
          <Limb d="M470 566 Q520 540 516 490" w={36} color={SKIN} />
          <g transform="translate(42 -6)">
            <Mug />
            <Grip x={474} y={462} rot={-3} />
          </g>
        </g>
        <Limb d="M416 486 Q452 520 466 562" w={52} color={TEE} />
      </>
    ),
  },
  shrug: {
    back: (
      <>
        <UpperArm />
        <OpenHand x={92} y={222} rot={-14} />
        <UpperArm right />
        <OpenHand x={508} y={222} rot={14} flip />
      </>
    ),
  },
};

const Eyes = () => (
    <g className={styles.eyes}>
      {[254, 346].map((x) => (
        <g key={x}>
          <path d={`M${x - 21} 244 Q${x} 224 ${x + 21} 244 Q${x} 260 ${x - 21} 244z`} fill="#fff" />
          {/* hazel: olive at the rim, honey around the pupil */}
          <circle cx={x} cy={242.5} r="11" fill="#6f7a3a" stroke="#3d4420" strokeWidth="2" />
          <circle cx={x} cy={242.5} r="7" fill="#b5803a" />
          <circle cx={x} cy={242.5} r="4.2" fill="#1c1410" />
          <circle cx={x + 4} cy={238.5} r="2.8" fill="#fff" />
          <path d={`M${x - 23} 245 Q${x} 221 ${x + 23} 243`} stroke={INK} strokeWidth="6" />
        </g>
      ))}
    </g>
);

/* Black horn-rimmed frames, between round and square, slightly heavier on top */
const Glasses = () => (
  <g>
    {[1, -1].map((side) => (
      <g key={side} transform={side < 0 ? "translate(600 0) scale(-1 1)" : undefined}>
        <path d="M215 238 L194 233" stroke="#0e1110" strokeWidth="6" />
        <path
          d="M234 218 Q252 215 271 218 Q288 220 289 236 C289 261 277 273 253 273 C228 273 215 261 215 236 Q216 220 234 218z"
          fill="#fff"
          fillOpacity=".12"
          stroke="#0e1110"
          strokeWidth="5.5"
        />
        <path d="M218 227 Q222 220 234 218 Q252 215 271 218 Q282 220 286 227" stroke="#0e1110" strokeWidth="8" />
        <path d="M234 220 Q244 218 254 218" stroke="#5b6662" strokeWidth="2" />
      </g>
    ))}
    <path d="M288 240 Q300 230 312 240" stroke="#0e1110" strokeWidth="5.5" />
    <path d="M226 258 l12 -20 M318 258 l12 -20" stroke="#fff" strokeWidth="2.5" opacity=".45" />
  </g>
);

const Mouth = () => (
  <>
    <path d="M262 326 Q300 338 338 326 Q332 366 300 366 Q268 366 262 326z" fill="#7a2323" stroke={INK} strokeWidth="4" />
    <path d="M268 329 Q300 340 332 329 L329 340 Q300 349 271 340z" fill="#fff" />
    <path d="M282 360 Q300 348 318 360 Q300 368 282 360z" fill="#d9666a" />
  </>
);

const Character = ({ pose = "wave", className }) => {
  const id = useId().replace(/:/g, "");
  const { arms, back, hideBadge, viewBox = "0 0 600 740", waist = 760 } = poses[pose];

  return (
    <svg
      viewBox={viewBox}
      className={[styles.character, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="Illustration of Mertcan: short dark hair, a short beard, black horn-rimmed glasses, a black t-shirt and a white lanyard"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <filter id={`pencil${id}`} filterUnits="userSpaceOnUse" x="-100" y="-40" width="800" height="800">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        <clipPath id={`tee${id}`}><path d="M172 484 Q208 448 248 434 H352 Q392 448 428 484 L406 760 H194z" /></clipPath>
        <clipPath id={`hair${id}`}><path d="M202 60 H398 V170 H202z M213 109 L241 92 L302 83 L363 92 L389 112" /></clipPath>
      </defs>

      <g filter={`url(#pencil${id})`}>
        {back}
        {/* body */}
        <path d={`M172 484 Q208 448 248 434 H352 Q392 448 428 484 L406 ${waist} H194z`} fill={TEE} stroke={INK} strokeWidth="5" />
        <path d={teeStrokes} clipPath={`url(#tee${id})`} stroke="#fff" strokeWidth="2.5" opacity=".11" />
        <path d="M248 372 V434 Q300 472 352 434 V372z" fill={SKIN} stroke={INK} strokeWidth="5" />
        <path d="M251 400 Q300 444 349 400 V430 Q300 456 251 430z" fill={SHADE} />
        <path d="M234 436 Q300 494 366 436" stroke={INK} strokeWidth="9" />

        {/* lanyard */}
        <path d="M232 440 L300 600 L368 440" stroke={INK} strokeWidth="21" />
        <path d="M232 440 L300 600 L368 440" stroke="#fff" strokeWidth="13" />
        {!hideBadge && (
          <>
            <rect x="291" y="594" width="18" height="24" rx="4" fill="#aebbb3" stroke={INK} strokeWidth="4" />
            <rect x="252" y="616" width="96" height="112" rx="10" fill="#fff" stroke={INK} strokeWidth="5" />
            <path d="M255 640 v-14 q0 -7 7 -7 h76 q7 0 7 7 v14z" fill="#2f7d4f" />
            <path d="M280 698 v-38 l20 25 l20 -25 v38" stroke={INK} strokeWidth="7" />
          </>
        )}

        {/* head */}
        <g transform="translate(300 424) scale(0.99 0.97) translate(-300 -406)">
          {[196, 404].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="254" rx="20" ry="31" fill={SKIN} stroke={INK} strokeWidth="5" />
              <path d={`M${x < 300 ? x - 6 : x + 6} 240 q${x < 300 ? 10 : -10} 12 0 28`} stroke={SHADE} strokeWidth="4" />
            </g>
          ))}
          <path d="M200 190 C198 112 402 112 400 190 C404 250 402 288 386 326 C366 380 332 406 300 406 C268 406 234 380 214 326 C198 288 196 250 200 190z" fill={SKIN} stroke={INK} strokeWidth="5" />
          <path d="M226 278 q16 12 30 4 M344 282 q16 8 30 -4" stroke="#e58f72" strokeWidth="13" opacity=".35" />

          {/* beard */}
          <path
            d="M200 236 C203 300 216 336 246 344 C256 319 280 307 300 312 C320 307 344 319 354 344 C384 336 397 300 400 236 C403 288 396 308 386 328 C366 382 332 408 300 408 C268 408 234 382 214 328 C204 308 197 288 200 236z"
            fill="#97715a"
          />
          <path d={beardStrokes} stroke="#2b1d16" strokeWidth="2.2" opacity=".55" />
          <path d="M286 372 q14 6 28 0" stroke={SKIN} strokeWidth="7" opacity=".45" />
          <Mouth />

          {/* nose */}
          <path d="M292 244 Q286 274 278 284 Q276 298 290 296 Q300 303 310 296 Q324 298 322 284" stroke={INK} strokeWidth="4.5" />
          <path d="M310 250 Q314 270 318 280" stroke={SHADE} strokeWidth="5" />

          <Eyes />
          <path transform="translate(0 -9)" d="M221 217 Q246 196 283 210 L282 222 Q248 212 225 227z M379 217 Q354 196 317 210 L318 222 Q352 212 375 227z" fill={HAIR} stroke={HAIR} strokeWidth="4" />
          <Glasses />

          {/* hair */}
          <path
            d="M199 236 C186 200 184 152 200 122 L196 112 L213 109 L215 98 L233 99 L241 87 L257 92 L270 82 L286 87 L302 79 L317 87 L334 80 L346 90 L363 87 L370 99 L387 99 L389 110 L404 113 L400 122 C416 152 414 200 401 236 C402 200 396 176 382 158 C356 146 330 154 300 148 C270 154 244 146 218 158 C204 176 198 200 199 236z"
            fill={HAIR}
            stroke={INK}
            strokeWidth="5"
          />
          <path d={hairStrokes} clipPath={`url(#hair${id})`} stroke="#8a6b57" strokeWidth="2.4" opacity=".5" />
        </g>

        <g key={pose} className={styles.arms}>{arms}</g>
      </g>
    </svg>
  );
};

export default Character;
