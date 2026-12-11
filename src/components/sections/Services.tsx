'use client';

import { Browser, DeviceMobile, Robot } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';

import type { Dict } from '../../data/i18n';
import { PaperStrip } from '../flyer/TornEdge';
import { Confetti, OldPoster } from '../flyer/Collage';

interface ServicesProps {
  t: Dict;
}

/* Each service is a torn strip pasted across the wall in its own flat colour. */
const STRIPS = [
  { color: 'text-tangerine', ink: 'text-[#111]', sub: 'text-[#111]/80', rot: -1.4, Icon: Browser, shift: 'md:mr-[8%]' },
  { color: 'text-grape', ink: 'text-[#F3EDE0]', sub: 'text-[#F3EDE0]/85', rot: 1.1, Icon: DeviceMobile, shift: 'md:ml-[10%]' },
  { color: 'text-grass', ink: 'text-[#111]', sub: 'text-[#111]/80', rot: -0.8, Icon: Robot, shift: 'md:mr-[4%] md:ml-[3%]' },
];

export function Services({ t }: ServicesProps) {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="relative overflow-hidden bg-paper py-20 md:py-32">
      <Confetti seed={5} />
      <OldPoster word="WEB APP" color="#7B57F0" seed={201} rotate={6} className="right-[-24%] top-[3%] hidden h-[220px] w-[40%] md:block" />
      <div className="shell relative">
        <h2 className="caps max-w-[16ch] text-[clamp(2.4rem,6vw,5.4rem)]">
          <span className="riso">{t.services.title}</span>
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-8 text-muted">{t.services.description}</p>

        <ul className="mt-14 flex flex-col gap-6 md:mt-20 md:gap-4">
          {t.services.items.map((item, i) => {
            const s = STRIPS[i % STRIPS.length];
            const Icon = s.Icon;
            return (
              <motion.li
                key={item.title}
                initial={reduce ? false : { y: 18, rotate: s.rot * 2.5 }}
                whileInView={{ y: 0, rotate: s.rot }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{ rotate: s.rot }}
                className={`relative ${s.shift}`}
              >
                <PaperStrip seed={40 + i * 7} className={s.color} />
                <span className="speckle" />
                <div className="relative grid items-center gap-4 px-6 py-8 md:grid-cols-[auto_1fr_minmax(0,34ch)] md:gap-10 md:px-12 md:py-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-[2.5px] border-[#111] bg-[#FFFDF8] text-[#111] md:h-16 md:w-16">
                    <Icon size={30} weight="bold" />
                  </span>
                  <h3 className={`caps text-[clamp(2rem,4.6vw,4.2rem)] ${s.ink}`}>{item.title}</h3>
                  <p className={`text-[16px] font-medium leading-7 ${s.sub}`}>{item.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
