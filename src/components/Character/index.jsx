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
  const base = 146 - Math.sin(t * Math.PI) * 12 - rand(i) * 26;
  const len = 20 + rand(i + 90) * 22;
  return `M${x} ${base} q${lean * 0.2} ${-len * 0.6} ${lean} ${-len}`;
}).join("");

const beardStrokes = Array.from({ length: 120 }, (_, i) => {
  const a = Math.PI * (0.03 + 0.94 * rand(i));
  const r = 0.8 + rand(i + 200) * 0.17;
  const x = 300 + Math.cos(a) * 98 * r;
  const y = 312 + Math.sin(a) * 88 * r;
  return `M${x} ${y} l${(x - 300) * 0.05 + rand(i + 9) * 3} ${9 + rand(i + 50) * 6}`;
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
    <Limb d={forearm} w={42} color={SKIN} />
    <Limb d={sleeve} w={64} color={TEE} />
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

const poses = {
  /* Six arms: one person plus AI, building everything at once */
  everything: {
    hideBadge: true,
    viewBox: "-60 0 720 740",
    back: (
      <>
        <g className={styles.busyA}>
          <UpperArm />
          <g transform="translate(94 216) rotate(-14)">
            <path d="M-12 56 V-84 L0 -112 L12 -84 V56z" fill="#f0b429" stroke={INK} strokeWidth="5" />
            <path d="M-12 -84 L0 -112 L12 -84z" fill={SKIN} stroke={INK} strokeWidth="5" />
            <path d="M-12 40 h24 v18 q-12 8 -24 0z" fill="#d6453d" stroke={INK} strokeWidth="5" />
          </g>
          <Grip x={92} y={220} rot={-14} />
        </g>
        <g className={styles.busyB}>
          <UpperArm right />
          <OpenHand x={508} y={222} rot={4} flip />
          <g transform="translate(508 122)">
            <path d="M0 -50 V-72" stroke={INK} strokeWidth="5" />
            <circle cy="-78" r="9" fill="#d6453d" stroke={INK} strokeWidth="4" />
            <path d="M-24 28 h48 l6 34 h-60z" fill="#aebbb3" stroke={INK} strokeWidth="5" />
            <path d="M-28 38 L-50 22 M28 38 L50 16" stroke={INK} strokeWidth="8" />
            <rect x="-46" y="-50" width="92" height="76" rx="22" fill="#fff" stroke={INK} strokeWidth="5" />
            <rect x="-34" y="-34" width="68" height="42" rx="14" fill={INK} />
            <path d="M-22 -10 q7 -10 14 0 M8 -10 q7 -10 14 0" stroke="#7fe0a3" strokeWidth="5" />
          </g>
        </g>
      </>
    ),
    arms: (
      <>
        <g className={styles.busyB}>
          <Limb d="M132 572 Q42 566 40 470" w={42} color={SKIN} />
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
          <Limb d="M468 576 Q560 580 550 500" w={42} color={SKIN} />
          <g transform="translate(42 0)">
            <path d="M534 430 q46 -4 42 32 q-4 30 -46 26" stroke={INK} strokeWidth="19" />
            <path d="M534 430 q46 -4 42 32 q-4 30 -46 26" stroke="#fff" strokeWidth="9" />
            <path d="M452 404 h84 l-6 92 q-2 12 -14 12 h-44 q-12 0 -14 -12z" fill="#fff" stroke={INK} strokeWidth="5" />
            <ellipse cx="494" cy="405" rx="42" ry="10" fill="#6d432b" stroke={INK} strokeWidth="5" />
            <Grip x={474} y={468} rot={-3} />
          </g>
        </g>
        <Limb d="M184 486 Q150 520 136 566" w={64} color={TEE} />
        <Limb d="M416 486 Q452 520 466 566" w={64} color={TEE} />
        <Limb d="M150 628 Q140 676 190 694" w={42} color={SKIN} />
        <Limb d="M450 628 Q460 676 410 694" w={42} color={SKIN} />
        <Limb d="M196 540 Q158 580 150 624" w={58} color={TEE} />
        <Limb d="M404 540 Q442 580 450 624" w={58} color={TEE} />
        <path d="M176 566 q0 -14 14 -14 h220 q14 0 14 14 l12 148 h-272z" fill="#cfd8d2" stroke={INK} strokeWidth="5" />
        <path d="M150 714 h300 l-10 20 h-280z" fill="#aebbb3" stroke={INK} strokeWidth="5" />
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
          <Limb d="M470 566 Q520 520 520 424" w={42} color={SKIN} />
          <OpenHand x={521} y={388} rot={8} flip />
        </g>
        <Limb d="M416 486 Q452 520 466 562" w={64} color={TEE} />
      </>
    ),
  },
};

const Eyes = () => (
    <g className={styles.eyes}>
      {[254, 346].map((x) => (
        <g key={x}>
          <path d={`M${x - 21} 244 Q${x} 224 ${x + 21} 244 Q${x} 260 ${x - 21} 244z`} fill="#fff" />
          <circle cx={x} cy={243} r="9.5" fill="#4b2f1e" />
          <circle cx={x + 3} cy={240} r="2.8" fill="#fff" />
          <path d={`M${x - 23} 245 Q${x} 221 ${x + 23} 243`} stroke={INK} strokeWidth="6" />
        </g>
      ))}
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
  const { arms, back, hideBadge, viewBox = "0 0 600 740" } = poses[pose];

  return (
    <svg
      viewBox={viewBox}
      className={[styles.character, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="Illustration of Mertcan: short dark hair, a short beard, a black t-shirt and a white lanyard"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <filter id={`pencil${id}`} filterUnits="userSpaceOnUse" x="-100" y="-40" width="800" height="800">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        <clipPath id={`tee${id}`}><path d="M158 484 Q200 446 244 434 H356 Q400 446 442 484 L430 760 H170z" /></clipPath>
        <clipPath id={`hair${id}`}><path d="M202 60 H398 V170 H202z M213 104 L241 80 L302 68 L363 80 L389 108" /></clipPath>
      </defs>

      <g filter={`url(#pencil${id})`}>
        {back}
        {/* body */}
        <path d="M158 484 Q200 446 244 434 H356 Q400 446 442 484 L430 760 H170z" fill={TEE} stroke={INK} strokeWidth="5" />
        <path d={teeStrokes} clipPath={`url(#tee${id})`} stroke="#fff" strokeWidth="2.5" opacity=".11" />
        <path d="M240 372 V434 Q300 476 360 434 V372z" fill={SKIN} stroke={INK} strokeWidth="5" />
        <path d="M243 400 Q300 446 357 400 V430 Q300 458 243 430z" fill={SHADE} />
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
        <g transform="translate(300 424) scale(1.07) translate(-300 -406)">
          {[196, 404].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="254" rx="20" ry="31" fill={SKIN} stroke={INK} strokeWidth="5" />
              <path d={`M${x < 300 ? x - 6 : x + 6} 240 q${x < 300 ? 10 : -10} 12 0 28`} stroke={SHADE} strokeWidth="4" />
            </g>
          ))}
          <path d="M200 190 C198 112 402 112 400 190 C404 250 404 292 392 330 C376 384 340 406 300 406 C260 406 224 384 208 330 C196 292 196 250 200 190z" fill={SKIN} stroke={INK} strokeWidth="5" />
          <path d="M226 278 q16 12 30 4 M344 282 q16 8 30 -4" stroke="#e58f72" strokeWidth="13" opacity=".35" />

          {/* beard */}
          <path
            d="M200 236 C206 296 220 326 246 334 C256 312 280 304 300 309 C320 304 344 312 354 334 C380 326 394 296 400 236 C404 292 400 312 392 332 C376 386 340 408 300 408 C260 408 224 386 208 332 C200 312 196 292 200 236z"
            fill="#7d5a45"
          />
          <path d={beardStrokes} stroke="#2b1d16" strokeWidth="2.4" opacity=".7" />
          <path d="M286 372 q14 6 28 0" stroke={SKIN} strokeWidth="7" opacity=".45" />
          <Mouth />

          {/* nose */}
          <path d="M292 244 Q286 274 278 284 Q276 298 290 296 Q300 303 310 296 Q324 298 322 284" stroke={INK} strokeWidth="4.5" />
          <path d="M310 250 Q314 270 318 280" stroke={SHADE} strokeWidth="5" />

          <Eyes />
          <path d="M221 217 Q246 196 283 210 L282 222 Q248 212 225 227z M379 217 Q354 196 317 210 L318 222 Q352 212 375 227z" fill={HAIR} stroke={HAIR} strokeWidth="4" />

          {/* hair */}
          <path
            d="M199 236 C186 200 184 152 200 122 L196 108 L213 104 L215 88 L233 90 L241 74 L257 80 L270 66 L286 74 L302 62 L317 73 L334 64 L346 78 L363 74 L370 90 L387 90 L389 106 L404 110 L400 122 C416 152 414 200 401 236 C402 200 396 176 382 158 C356 146 330 154 300 148 C270 154 244 146 218 158 C204 176 198 200 199 236z"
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
