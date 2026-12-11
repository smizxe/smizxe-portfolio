import type { ReactNode } from 'react';
import { rng } from './paper';
import { PaperStrip } from './TornEdge';

/*
  The hero's cut-paper field, authored as flat SVG: paint splashes, a tube-house
  city on both flanks, a green field, and confetti. Every shape is a flat
  gouache fill with an ink outline, like screenprinted cut paper. Three layers
  parallax at .85 / 1 / 1.15 through the --sy scroll variable.
*/

const INK = '#111';
const CREAM = '#F3EDE0';
const FACADES = ['#7B57F0', '#EE1F8A', '#FF6A00', '#1C7FE2', '#3EA83E', '#F4451E', '#F3EDE0'];

interface Region {
  from: number;
  to: number;
  ground: number;
  /** Which side gets taller, so the centre stays calm. */
  tallSide: 'left' | 'right';
  maxH: number;
  minH: number;
}

/** A row of Vietnamese tube houses: narrow, tall, balconied, each a different paint. */
function City({ seed, region }: { seed: number; region: Region }) {
  const r = rng(seed);
  const houses: ReactNode[] = [];
  let x = region.from;
  let i = 0;
  while (x < region.to) {
    const w = 46 + Math.floor(r() * 40);
    const span = region.to - region.from;
    const t = (x - region.from) / span;
    const bias = region.tallSide === 'left' ? 1 - t : t;
    const h = region.minH + (region.maxH - region.minH) * (0.35 + bias * 0.65) * (0.7 + r() * 0.3);
    const top = region.ground - h;
    const fill = FACADES[Math.floor(r() * FACADES.length)];
    const winFill = fill === CREAM ? INK : CREAM;
    const rows = Math.floor((h - 40) / 34);
    const cols = w > 70 ? 3 : 2;
    const ww = (w - 14 - (cols - 1) * 7) / cols;
    const roof = r();

    houses.push(
      <g key={i}>
        {roof > 0.72 ? (
          <rect x={x + w * 0.2} y={top - 16} width={w * 0.34} height={16} fill={CREAM} stroke={INK} strokeWidth={2.5} />
        ) : null}
        <rect x={x} y={top} width={w} height={h} fill={fill} stroke={INK} strokeWidth={2.5} />
        {Array.from({ length: rows }).map((_, ri) =>
          Array.from({ length: cols }).map((__, ci) => {
            const lit = r() > 0.82;
            return (
              <rect
                key={`${ri}-${ci}`}
                x={x + 7 + ci * (ww + 7)}
                y={top + 14 + ri * 34}
                width={ww}
                height={18}
                fill={lit ? '#FF6A00' : winFill}
                opacity={lit ? 1 : 0.9}
              />
            );
          }),
        )}
        {/* balcony rail on a couple of floors */}
        {r() > 0.4 ? (
          <g stroke={INK} strokeWidth={2}>
            <line x1={x - 3} y1={top + 48} x2={x + w + 3} y2={top + 48} />
            {Array.from({ length: Math.floor(w / 9) }).map((_, bi) => (
              <line key={bi} x1={x + 2 + bi * 9} y1={top + 36} x2={x + 2 + bi * 9} y2={top + 48} />
            ))}
          </g>
        ) : null}
        {/* shop signboard at street level */}
        {r() > 0.35 ? (
          <rect
            x={x + 4}
            y={region.ground - 46}
            width={w - 8}
            height={14}
            fill={FACADES[(Math.floor(r() * 7) + 2) % FACADES.length]}
            stroke={INK}
            strokeWidth={2}
          />
        ) : null}
      </g>,
    );
    x += w - 2;
    i += 1;
  }
  return <g>{houses}</g>;
}

function Star({ x, y, s = 1, fill = '#FF6A00', rot = 0 }: { x: number; y: number; s?: number; fill?: string; rot?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      d="M0 -30 L9 -9 L31 -8 L13 6 L20 28 L0 15 L-20 28 L-13 6 L-31 -8 L-9 -9 Z"
      fill={fill}
      stroke={INK}
      strokeWidth={2.5 / s}
      strokeLinejoin="round"
    />
  );
}

function Heart({ x, y, s = 1, fill = '#EE1F8A', rot = 0 }: { x: number; y: number; s?: number; fill?: string; rot?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      d="M0 12 C-16 0 -22 -8 -16 -16 C-10 -22 -2 -18 0 -12 C2 -18 10 -22 16 -16 C22 -8 16 0 0 12 Z"
      fill={fill}
    />
  );
}

function Scribble({ d, color, w = 4 }: { d: string; color: string; w?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

function Layer({ speed, children }: { speed: number; children: ReactNode }) {
  return (
    <g
      style={{
        transform: `translate3d(0, calc(var(--sy, 0) * ${(1 - speed) * 0.6}px), 0)`,
        willChange: 'transform',
      }}
    >
      {children}
    </g>
  );
}

/* Rough paint splash blobs. */
const SPLASH_TL =
  'M-20 -20 L460 -20 C430 30 470 60 400 90 C340 120 360 170 290 160 C230 150 250 220 170 210 C110 200 120 260 40 250 C10 245 -10 270 -20 260 Z';
const SPLASH_TR =
  'M1460 -20 L960 -20 C1000 40 950 70 1030 100 C1100 125 1060 190 1150 180 C1220 172 1210 240 1300 225 C1360 215 1380 270 1460 250 Z';
const FIELD =
  'M-20 900 L-20 745 C120 720 240 760 380 740 C500 724 560 770 720 760 C880 750 960 722 1080 742 C1220 765 1330 726 1460 740 L1460 900 Z';

export function HeroCollage() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* desktop and tablet: full field */}
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 hidden h-full w-full md:block">
        <Layer speed={0.85}>
          <path d={SPLASH_TL} fill="#EE1F8A" />
          <path d="M-20 -20 L240 -20 C220 40 160 30 140 90 C120 140 40 120 -20 150 Z" fill="#7B57F0" />
          <path d={SPLASH_TR} fill="#FF6A00" />
          <path d="M1460 -20 L1210 -20 C1230 50 1300 40 1320 100 C1340 150 1400 130 1460 170 Z" fill="#EE1F8A" />
          <circle cx={318} cy={178} r={58} fill="#F4451E" stroke={INK} strokeWidth={2.5} />
          <circle cx={1150} cy={210} r={34} fill="#1C7FE2" stroke={INK} strokeWidth={2.5} />
        </Layer>
        <Layer speed={1}>
          <City seed={11} region={{ from: -30, to: 370, ground: 770, tallSide: 'left', maxH: 470, minH: 170 }} />
          <City seed={29} region={{ from: 1070, to: 1470, ground: 770, tallSide: 'right', maxH: 480, minH: 170 }} />
          <path d={FIELD} fill="#3EA83E" stroke={INK} strokeWidth={2.5} />
          <Scribble d="M40 820 q20 -18 40 0 t40 0 t40 0" color="#F3EDE0" />
          <Scribble d="M1240 830 q20 -18 40 0 t40 0 t40 0" color="#F3EDE0" />
          <Scribble d="M560 850 q30 -30 60 -4 q24 22 52 -10" color="#1C7FE2" w={5} />
          <ellipse cx={210} cy={790} rx={90} ry={40} fill="#2E8A2E" stroke={INK} strokeWidth={2.5} />
          <ellipse cx={1260} cy={786} rx={110} ry={44} fill="#2E8A2E" stroke={INK} strokeWidth={2.5} />
        </Layer>
        <Layer speed={1.15}>
          <Star x={470} y={120} s={1.2} fill="#FF6A00" rot={-12} />
          <Star x={1100} y={330} s={0.8} fill="#1C7FE2" rot={14} />
          <Star x={95} y={330} s={0.9} fill="#F3EDE0" rot={8} />
          <Heart x={1330} y={360} s={1.6} fill="#EE1F8A" rot={-10} />
          <Heart x={300} y={600} s={1.1} fill="#7B57F0" rot={14} />
          <path d="M520 40 L548 92 L496 88 Z" fill="#1C7FE2" stroke={INK} strokeWidth={2.5} />
          <path d="M930 70 L964 54 L958 98 Z" fill="#3EA83E" stroke={INK} strokeWidth={2.5} />
          <path d="M1110 610 L1140 650 L1096 656 Z" fill="#EE1F8A" stroke={INK} strokeWidth={2.5} />
          <Scribble d="M600 70 q14 -26 28 0 q14 26 28 0 q14 -26 28 0" color="#7B57F0" />
          <Scribble d="M1180 500 l18 -24 l10 26 l18 -28 l10 26" color="#111" />
          <Scribble d="M230 540 c30 -40 70 10 40 30 c-30 20 -10 -60 40 -40" color="#1C7FE2" />
        </Layer>
      </svg>

      {/* phones: splashes up top, a short street along the bottom */}
      <svg viewBox="0 0 400 1000" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full md:hidden">
        <path d="M-10 -10 L220 -10 C200 30 220 50 170 64 C120 78 130 110 70 104 C30 100 20 130 -10 124 Z" fill="#EE1F8A" />
        <path d="M410 -10 L260 -10 C270 30 300 30 310 64 C320 90 370 84 410 104 Z" fill="#FF6A00" />
        <circle cx={352} cy={236} r={22} fill="#F4451E" stroke={INK} strokeWidth={2.5} />
        <Star x={40} y={300} s={0.6} fill="#7B57F0" rot={-10} />
        <City seed={11} region={{ from: -20, to: 160, ground: 940, tallSide: 'left', maxH: 190, minH: 90 }} />
        <City seed={29} region={{ from: 250, to: 420, ground: 940, tallSide: 'right', maxH: 200, minH: 90 }} />
        <path d="M-10 1010 L-10 930 C80 915 160 945 240 932 C320 920 360 936 410 928 L410 1010 Z" fill="#3EA83E" stroke={INK} strokeWidth={2.5} />
      </svg>
      <div className="speckle" />
    </div>
  );
}

/** A quieter scatter for later sections: a few shapes in the margins. */
export function Confetti({ seed = 3, className = '' }: { seed?: number; className?: string }) {
  const r = rng(seed);
  const colors = ['#EE1F8A', '#7B57F0', '#3EA83E', '#1C7FE2', '#FF6A00', '#F4451E'];
  const bits = Array.from({ length: 9 }).map((_, i) => {
    const left = i % 2 === 0 ? 1 + r() * 7 : 92 + r() * 6;
    return { left, top: 4 + r() * 90, c: colors[i % colors.length], k: i % 3, rot: r() * 60 - 30 };
  });
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {bits.map((b, i) => (
        <svg
          key={i}
          viewBox="-20 -20 40 40"
          className="absolute h-8 w-8"
          style={{ left: `${b.left}%`, top: `${b.top}%`, transform: `rotate(${b.rot}deg)` }}
        >
          {b.k === 0 ? (
            <path d="M0 -14 L13 10 L-13 10 Z" fill={b.c} />
          ) : b.k === 1 ? (
            <circle r={8} fill={b.c} />
          ) : (
            <path d="M-18 0 q9 -14 18 0 t18 0" fill="none" stroke={b.c} strokeWidth={4} strokeLinecap="round" />
          )}
        </svg>
      ))}
    </div>
  );
}

/**
 * An older poster the newer flyers were pasted over: opaque gouache paper with
 * torn ends, a strip of tape, and oversized letters cut off by the tear.
 * Section content and flyers sit on top of it. Decorative only.
 */
export function OldPoster({
  word,
  color,
  seed = 1,
  className = '',
  rotate = -4,
}: {
  word: string;
  color: string;
  seed?: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`tape pointer-events-none absolute ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, color }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <PaperStrip seed={seed} />
        <span className="speckle" />
        <span className="caps absolute left-[4%] top-[-0.28em] whitespace-nowrap text-[9rem] leading-none text-[#111]/20">
          {word}
        </span>
      </div>
    </div>
  );
}
