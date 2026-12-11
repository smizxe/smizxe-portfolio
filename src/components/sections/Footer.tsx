'use client';

import type { Dict } from '../../data/i18n';
import { scrollToId } from '../../lib/scroll';
import { TornEdge } from '../flyer/TornEdge';
import { GOUACHE } from '../flyer/paper';

interface FooterProps {
  t: Dict;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#111] text-[#F3EDE0]" style={{ ['--speck' as string]: '17 17 17' }}>
      <TornEdge seed={88} flip className="text-magenta" />
      <div className="shell pb-6 pt-12 md:pt-16">
        <button onClick={() => scrollToId('top')} aria-label="Yangai, back to top" className="group block w-full">
          <span aria-hidden="true" className="caps flex justify-between text-[clamp(4.6rem,21vw,19rem)] leading-[0.8] tracking-[-0.03em]">
            {Array.from('YANGAI').map((ch, i) => (
              <span
                key={i}
                className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-2"
                style={{ color: GOUACHE[i % GOUACHE.length], transitionDelay: `${i * 30}ms` }}
              >
                {ch}
              </span>
            ))}
          </span>
        </button>
      </div>
      <div className="shell flex flex-col gap-4 border-t-2 border-dashed border-[#F3EDE0]/25 py-8 md:flex-row md:items-start md:justify-between md:gap-10">
        <p className="text-[14px] font-semibold">{t.footer.copyright}</p>
        <p className="max-w-[70ch] text-[13px] leading-6 text-[#F3EDE0]/65">{t.footer.disclaimer}</p>
        <img src="/logo.png" alt="Yangai" className="h-8 w-auto self-start" />
      </div>
    </footer>
  );
}
