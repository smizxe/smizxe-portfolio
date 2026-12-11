'use client';

import { CheckCircle, UserCircle, Translate, ChatCircleDots } from '@phosphor-icons/react';

import type { Dict, Lang } from '../../data/i18n';
import LeadForm from '../LeadForm';
import { HeroCollage } from '../flyer/Collage';
import { Sticker } from '../flyer/Sticker';
import { TornEdge } from '../flyer/TornEdge';
import { GOUACHE } from '../flyer/paper';

interface HeroProps {
  t: Dict;
  lang: Lang;
}

const CHIP_ICONS = [CheckCircle, UserCircle, Translate, ChatCircleDots];
const CHIP_COLORS = ['text-cobalt', 'text-magenta', 'text-grass', 'text-grape'];

function BigWord({ word }: { word: string }) {
  return (
    <span aria-hidden="true" className="flex justify-center">
      {Array.from(word).map((ch, i) => (
        <span
          key={i}
          className="riso letter-flip"
          style={{ ['--c' as string]: GOUACHE[i % GOUACHE.length], animationDelay: `${0.1 + i * 0.09}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Hero({ t, lang }: HeroProps) {
  const f = t.flyer;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-paper">
      <HeroCollage />

      {/* stickers ride the art layer, inside the flanks */}
      <Sticker rotate={-8} tail="left" className="left-[7%] top-[24%] hidden md:block">
        {f.stickers.web}
      </Sticker>
      <Sticker rotate={6} tail="right" className="right-[8%] top-[30%] hidden md:block">
        {f.stickers.app}
      </Sticker>
      <Sticker rotate={-5} className="left-[16%] top-[52%] hidden lg:block" style={{ filter: 'none' }}>
        <span className="text-tangerine">{f.stickers.ai}</span>
      </Sticker>

      {/* spinning badge */}
      <div aria-hidden="true" className="absolute right-[6%] top-[58%] hidden h-32 w-32 lg:block xl:right-[9%]">
        <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
          <defs>
            <path id="badge-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <circle cx="60" cy="60" r="58" fill="#7B57F0" stroke="#111" strokeWidth="2.5" />
          <text fill="#F3EDE0" fontSize="11.5" fontWeight="900" letterSpacing="1.5">
            <textPath href="#badge-circle">{(f.badge + f.badge).toUpperCase()}</textPath>
          </text>
          <path
            transform="translate(60 60) scale(0.7)"
            d="M0 -30 L9 -9 L31 -8 L13 6 L20 28 L0 15 L-20 28 L-13 6 L-31 -8 L-9 -9 Z"
            fill="#FF6A00"
            stroke="#111"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col items-center justify-center pb-16 pt-28 text-center md:pb-24 md:pt-28">
        <h1 className="caps flex flex-col items-center">
          <span className="riso text-[clamp(2.1rem,6.2vw,5.6rem)]">{f.heroTop}</span>
          <span className="sr-only">Yangai</span>
          <span className="my-[0.04em] text-[clamp(3.6rem,18.5vw,14.5rem)] leading-[0.82] tracking-[-0.035em]">
            <BigWord word="YANGAI" />
          </span>
          <span className="riso text-[clamp(1.9rem,5.4vw,4.8rem)]">{f.heroBottom}</span>
        </h1>

        <p className="brush mt-6 max-w-[min(92vw,820px)] text-[clamp(1rem,1.6vw,1.35rem)] font-bold leading-snug md:mt-8">
          {f.subline} <span style={{ color: 'var(--brush-accent)' }}>{f.sublineAccent}</span>
        </p>

        <div className="mt-8 w-full max-w-[1020px] text-left md:mt-10">
          <LeadForm lang={lang} variant="ticket" formId="hero-form" />
          <ul className="mx-auto mt-[-2px] grid w-[94%] grid-cols-2 gap-x-4 gap-y-2 rounded-b-lg border-[2.5px] border-t-0 border-[#111] bg-card px-4 py-3 md:flex md:items-center md:justify-around md:py-3.5">
            {f.chips.map((chip, i) => {
              const Icon = CHIP_ICONS[i % CHIP_ICONS.length];
              return (
                <li key={chip} className="flex items-center gap-2 text-left text-[13px] font-semibold text-ink md:text-[14px]">
                  <Icon size={20} weight="fill" className={`shrink-0 ${CHIP_COLORS[i % CHIP_COLORS.length]}`} />
                  {chip}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <TornEdge seed={7} className="absolute inset-x-0 bottom-[-2px] z-20 text-grape" />
    </section>
  );
}
