'use client';

import type { Dict } from '../../data/i18n';
import { TornEdge, PaperStrip } from '../flyer/TornEdge';
import { OldPoster } from '../flyer/Collage';
import { Sticker } from '../flyer/Sticker';

interface StoryProps {
  t: Dict;
}

/* Timeline notes: torn paper of different sizes and tilts, taped up in order. */
const NOTES = [
  { paper: 'text-tangerine', rot: -2.4, cls: 'sm:col-span-4' },
  { paper: 'text-cobalt', rot: 1.8, cls: 'sm:col-span-3 sm:mt-10' },
  { paper: 'text-magenta', rot: 1.2, cls: 'sm:col-span-3 sm:-mt-4' },
  { paper: 'text-grass', rot: -1.6, cls: 'sm:col-span-4 sm:mt-6' },
];

export function Story({ t }: StoryProps) {
  return (
    <section id="story" className="relative overflow-hidden bg-paper">
      <TornEdge seed={33} flip className="relative z-10 text-paper-deep" />
      <OldPoster word="STUDIO" color="#1C7FE2" seed={203} rotate={-3} className="left-[-12%] top-[30%] hidden h-[260px] w-[34%] lg:block" />
      <div className="shell relative grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <figure className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:mx-0 lg:self-start">
          <div
            className="tape relative rounded-sm border-[2.5px] border-[#111] bg-[#FFFDF8] p-3 pb-14 shadow-[0_12px_30px_rgba(17,17,17,0.2)]"
            style={{ transform: 'rotate(-2.5deg)' }}
          >
            <img
              src="/images/smizxe-ngoi.jpg"
              alt="Vuong Hoang Giang, founder and developer of Agency Yangai"
              loading="lazy"
              width={720}
              height={900}
              className="aspect-[4/5] w-full rounded-[2px] border-2 border-[#111] object-cover object-center"
            />
            <figcaption className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between gap-3 text-[#111]">
              <span className="text-[15px] font-extrabold">{t.story.name}</span>
              <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#4A443C]">{t.story.overlay}</span>
            </figcaption>
          </div>
          <Sticker rotate={8} tail="left" className="-right-2 top-10 md:-right-8">
            {t.flyer.stickers.hello}
          </Sticker>
        </figure>

        <div className="lg:col-span-7">
          <h2 className="caps max-w-[15ch] text-[clamp(2.4rem,5.4vw,4.8rem)]">
            <span className="riso">{t.story.title}</span>
          </h2>
          <p className="mt-6 max-w-[60ch] text-[17px] leading-8 text-muted">{t.story.description}</p>

          <ol className="mt-14 grid gap-8 sm:grid-cols-7 sm:gap-x-6 sm:gap-y-8">
            {t.story.timeline.map((item, i) => {
              const n = NOTES[i % NOTES.length];
              return (
                <li key={item.year} className={`relative ${n.cls}`} style={{ transform: `rotate(${n.rot}deg)` }}>
                  <div className="tape relative px-5 pb-6 pt-7 text-[#111]">
                    <PaperStrip seed={120 + i * 9} className={n.paper} />
                    <span className="speckle" />
                    <div className="relative">
                      <span className="caps block text-[3rem] leading-none">{item.year}</span>
                      <h3 className="mt-3 text-[17px] font-extrabold leading-snug">{item.title}</h3>
                      <p className="mt-2 text-[14.5px] font-medium leading-6 text-[#111]/85">{item.desc}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
