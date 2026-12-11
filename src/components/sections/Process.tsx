'use client';

import type { Dict } from '../../data/i18n';
import { TornEdge, PaperStrip } from '../flyer/TornEdge';
import { OldPoster } from '../flyer/Collage';

interface ProcessProps {
  t: Dict;
}

/* Three flyers pasted on the night hoarding, in order. The step number is the
   flyer's headline, set in its own riso colour. */
const FLYERS = [
  { paper: 'text-tangerine', num: '#111', rot: -2.2, shift: 'md:mt-0' },
  { paper: 'text-[#F3EDE0]', num: '#7B57F0', rot: 1.6, shift: 'md:mt-20' },
  { paper: 'text-cobalt', num: '#111', rot: -1.2, shift: 'md:mt-8' },
];

export function Process({ t }: ProcessProps) {
  return (
    <section className="relative overflow-hidden bg-[#111] text-[#F3EDE0]">
      <TornEdge seed={52} flip className="relative z-10 text-paper" />
      <OldPoster word="LINEUP" color="#EE1F8A" seed={204} rotate={-4} className="bottom-[8%] right-[-16%] hidden h-[240px] w-[42%] md:block" />
      <OldPoster word="SHOW" color="#3EA83E" seed={205} rotate={4} className="bottom-[14%] left-[-14%] hidden h-[200px] w-[30%] md:block" />
      <div className="shell relative py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="caps text-[clamp(2.6rem,6.2vw,5.6rem)] md:col-span-8">{t.process.title}</h2>
          <p className="text-[16px] leading-7 text-[#F3EDE0]/80 md:col-span-4">{t.process.description}</p>
        </div>

        <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {t.process.steps.map((step, i) => {
            const f = FLYERS[i % FLYERS.length];
            return (
              <li key={step.title} className={`relative ${f.shift}`} style={{ transform: `rotate(${f.rot}deg)` }}>
                <div className="tape relative px-6 pb-8 pt-9 text-[#111] md:px-7">
                  <PaperStrip seed={90 + i * 5} className={f.paper} />
                  <span className="speckle" />
                  <div className="relative">
                    <span className="caps block text-[clamp(4.2rem,8vw,6.5rem)] leading-[0.9]" style={{ color: f.num }}>
                      {i + 1}
                    </span>
                    <span className="mt-1 block text-[13px] font-extrabold uppercase tracking-[0.06em]">
                      {t.process.stepPrefix} {i + 1}
                    </span>
                    <h3 className="caps mt-4 text-[clamp(1.6rem,2.4vw,2.1rem)]">{step.title}</h3>
                    <p className="mt-3 text-[15.5px] font-medium leading-7 text-[#111]/85">{step.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <TornEdge seed={61} className="relative z-10 text-paper" />
    </section>
  );
}
