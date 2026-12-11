'use client';

import { useEffect, useState } from 'react';
import { List, X, Sun, Moon, ArrowRight } from '@phosphor-icons/react';

import type { Dict, Lang } from '../../data/i18n';
import { scrollToId } from '../../lib/scroll';

type Theme = 'light' | 'dark';

interface NavProps {
  t: Dict;
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
}

const SECTIONS = ['services', 'work', 'story', 'testimonials', 'contact'] as const;

export function Nav({ t, lang, setLang, theme, toggleTheme }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  const langSwitch = (
    <div className="flex items-center rounded-full border-2 border-ink p-0.5 text-[12px] font-extrabold">
      {(['vi', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === l ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/10'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? 'border-b-2 border-ink bg-paper' : 'border-b-2 border-transparent'
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-4 lg:gap-8">
        <button onClick={() => go('top')} className="flex items-center" aria-label="Agency Yangai, back to top">
          <img src="/logo-black.png" alt="Yangai" className="h-9 w-auto dark:hidden" />
          <img src="/logo.png" alt="Yangai" className="hidden h-9 w-auto dark:block" />
        </button>

        <nav className="ml-auto hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary">
          {SECTIONS.map((id) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="text-[15px] font-extrabold uppercase tracking-[0.02em] text-ink underline-offset-[6px] transition-colors hover:text-flame hover:underline hover:decoration-[3px]"
            >
              {t.nav[id]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">{langSwitch}</div>
          <button
            onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} weight="bold" /> : <Moon size={17} weight="bold" />}
          </button>
          <button onClick={() => go('contact')} className="pill hidden !py-2.5 md:inline-flex">
            {t.hero.secondaryCta}
            <ArrowRight size={16} weight="bold" />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink lg:hidden"
            aria-label={lang === 'vi' ? 'Mở menu' : 'Toggle menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="h-[calc(100svh-72px)] overflow-y-auto bg-paper lg:hidden">
          <nav className="shell flex flex-col py-6" aria-label="Mobile">
            {SECTIONS.map((id, i) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="caps border-b-2 border-ink py-4 text-left text-[2.4rem]"
                style={{ color: ['#F4451E', '#7B57F0', '#2E8A2E', '#1C7FE2', '#D0157A'][i] }}
              >
                {t.nav[id]}
              </button>
            ))}
            <div className="mt-6 flex items-center justify-between">
              {langSwitch}
              <button onClick={() => go('contact')} className="pill">
                {t.hero.secondaryCta}
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
