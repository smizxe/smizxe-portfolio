'use client';

import type { Dict } from '../../data/i18n';
import { feedbackImages } from '../../data/feedbackImages';
import { Confetti, OldPoster } from '../flyer/Collage';

interface TestimonialsProps {
  t: Dict;
}

/* Speech bubbles: flat colour, ink border, a tail. Text colour picked per fill. */
const BUBBLES = [
  { bg: 'bg-card', fg: 'text-ink', sub: 'text-muted', rot: -1.2, tail: 'text-card' },
  { bg: 'bg-magenta', fg: 'text-[#111]', sub: 'text-[#111]/75', rot: 1, tail: 'text-magenta' },
  { bg: 'bg-grape', fg: 'text-white', sub: 'text-white/80', rot: -0.6, tail: 'text-grape' },
  { bg: 'bg-tangerine', fg: 'text-[#111]', sub: 'text-[#111]/75', rot: 1.4, tail: 'text-tangerine' },
  { bg: 'bg-card', fg: 'text-ink', sub: 'text-muted', rot: 0.8, tail: 'text-card' },
  { bg: 'bg-cobalt', fg: 'text-[#111]', sub: 'text-[#111]/80', rot: -1.4, tail: 'text-cobalt' },
];

export function Testimonials({ t }: TestimonialsProps) {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-paper py-20 md:py-28">
      <Confetti seed={9} />
      <OldPoster word="FEEDBACK" color="#FF6A00" seed={202} rotate={-5} className="right-[-24%] top-[3%] hidden h-[200px] w-[40%] md:block" />
      <div className="shell relative">
        <h2 className="caps max-w-[18ch] text-[clamp(2.4rem,5.6vw,5rem)]">
          <span className="riso">{t.testimonials.title}</span>
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-8 text-muted">{t.testimonials.subtitle}</p>
        <p className="mt-3 text-[14px] font-bold uppercase tracking-[0.04em] text-ink">{t.flyer.paraphrased}</p>

        <ul className="mt-14 columns-1 gap-8 sm:columns-2 lg:columns-3">
          {t.testimonials.items.map((item, i) => {
            const b = BUBBLES[i % BUBBLES.length];
            return (
              <li key={item.author} className="mb-12 break-inside-avoid">
                <figure style={{ transform: `rotate(${b.rot}deg)` }}>
                  <blockquote className={`relative rounded-lg border-[2.5px] border-[#111] p-6 ${b.bg}`}>
                    <span className="speckle rounded-lg" />
                    <p className={`relative text-[17px] font-semibold leading-7 ${b.fg}`}>{item.text}</p>
                    <svg viewBox="0 0 30 22" className={`absolute -bottom-[21px] left-8 h-[22px] w-[30px] ${b.tail}`} aria-hidden="true">
                      <path d="M0 0 L30 0 L6 22 Z" fill="currentColor" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
                      <path d="M1.5 -1 L28.5 -1" stroke="currentColor" strokeWidth="4" />
                    </svg>
                  </blockquote>
                  <figcaption className="mt-7 pl-2">
                    <span className="block text-[15px] font-extrabold text-ink">{item.author}</span>
                    <span className="block text-[13px] font-semibold uppercase tracking-[0.04em] text-muted">{item.role}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>

      {/* real client screenshots, pasted along a running strip */}
      <div className="relative mt-10">
        <p className="shell caps mb-6 text-[clamp(1.4rem,2.6vw,2.2rem)]">{t.flyer.shotsLabel}</p>
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee gap-6 py-6 hover:[animation-play-state:paused]" style={{ animationDuration: '90s' }}>
            {[...feedbackImages, ...feedbackImages].map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="tape relative h-72 shrink-0 rounded-sm border-[2.5px] border-[#111] bg-[#FFFDF8] p-2 md:h-96"
                style={{ transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)` }}
              >
                <img
                  src={src}
                  alt="Client feedback screenshot for an Agency Yangai project"
                  loading="lazy"
                  className="h-full w-auto rounded-[2px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
