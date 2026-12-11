'use client';

import { ArrowUpRight } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';

import type { Dict } from '../../data/i18n';
import { projects } from '../../data/site';
import { TornEdge } from '../flyer/TornEdge';

interface WorkProps {
  t: Dict;
}

/* Layout of the hoarding: span on a 12-col grid, resting angle, tag sticker colours. */
const PASTE: { span: string; rot: number; tag: string[]; pos?: string }[] = [
  { span: 'md:col-span-7', rot: -1.6, tag: ['bg-magenta text-white', 'bg-[#F3EDE0] text-[#111]', 'bg-cobalt text-white'] },
  { span: 'md:col-span-5 md:mt-16', rot: 1.4, tag: ['bg-grape text-white', 'bg-tangerine text-[#111]'] },
  { span: 'md:col-span-5', rot: 1.1, tag: ['bg-[#111] text-[#F3EDE0]', 'bg-flame text-[#111]'] },
  { span: 'md:col-span-7 md:mt-10', rot: -1.2, tag: ['bg-grass text-[#111]', 'bg-[#F3EDE0] text-[#111]'], pos: 'left top' },
  { span: 'md:col-span-6', rot: -0.9, tag: ['bg-cobalt text-white', 'bg-tangerine text-[#111]', 'bg-magenta text-white', 'bg-grape text-white'] },
  { span: 'md:col-span-6 md:mt-14', rot: 1.5, tag: ['bg-grass text-[#111]', 'bg-cobalt text-white', 'bg-[#F3EDE0] text-[#111]'] },
];

export function Work({ t }: WorkProps) {
  const reduce = useReducedMotion();
  return (
    <section id="work" className="relative bg-paper-deep">
      <TornEdge seed={21} flip className="text-paper" />
      <div className="shell relative py-20 md:py-28">
        <div className="relative grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="caps text-[clamp(2.6rem,6.4vw,5.8rem)] md:col-span-8">
            <span className="riso">{t.projects.title}</span>
          </h2>
          <p className="text-[16px] leading-7 text-muted md:col-span-4">{t.projects.description}</p>
        </div>

        <ul className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-10 md:gap-y-16">
          {t.projects.list.map((project, i) => {
            const meta = projects[i];
            const p = PASTE[i % PASTE.length];
            if (!meta) return null;
            return (
              <motion.li
                key={project.title}
                className={p.span}
                initial={reduce ? false : { y: 20, rotate: p.rot * 2 }}
                whileInView={{ y: 0, rotate: p.rot }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ rotate: p.rot }}
              >
                <a
                  href={meta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tape group relative block rounded-sm border-[2.5px] border-[#111] bg-card p-3 shadow-[0_8px_22px_rgba(17,17,17,0.16)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:rotate-[0.6deg] hover:shadow-[0_22px_40px_rgba(17,17,17,0.24)] md:p-4"
                >
                  <div className="overflow-hidden rounded-[2px] border-2 border-[#111] bg-paper-deep">
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      loading="lazy"
                      style={{ objectPosition: p.pos ?? 'center top' }}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, ti) => (
                      <span
                        key={tag}
                        className={`rounded-full border-2 border-[#111] px-3 py-1 text-[12px] font-extrabold uppercase tracking-[0.03em] ${p.tag[ti % p.tag.length]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <h3 className="caps text-[clamp(1.8rem,3.2vw,2.8rem)]">{project.title}</h3>
                    <span className="mb-1 inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-ink px-3 py-1.5 text-[13px] font-extrabold uppercase transition-colors group-hover:bg-zest group-hover:text-[#111]">
                      {t.flyer.visit}
                      <ArrowUpRight size={14} weight="bold" />
                    </span>
                  </div>
                  <p className="mt-2 max-w-[62ch] text-[15px] leading-7 text-muted">{project.desc}</p>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
