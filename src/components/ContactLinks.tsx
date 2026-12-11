'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, EnvelopeSimple, ChatCircleDots, FacebookLogo, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';

import { i18n } from '../data/i18n';

interface ContactLinksProps {
  lang: 'vi' | 'en';
  className?: string;
}

const TAB = 'group relative flex min-h-[150px] flex-1 flex-col items-center justify-start gap-2 border-l-2 border-dashed border-[#111]/40 px-1 pt-3 pb-4 text-center transition-[transform,background-color] duration-200 ease-out first:border-l-0 hover:-translate-y-1 hover:rotate-[-2deg] md:min-h-[178px]';
const TAB_TEXT = 'text-[13px] font-extrabold uppercase tracking-[0.04em] text-[#111] [writing-mode:vertical-rl] rotate-180 md:text-[15px]';

/**
 * The classic tear-off flyer: a sheet with the offer on top and a fringe of
 * contact tabs at the bottom. Every tab is a real link (or opens the Zalo QR).
 */
export default function ContactLinks({ lang, className = '' }: ContactLinksProps) {
  const t = i18n[lang].contact;
  const f = i18n[lang].flyer;
  const [isZaloOpen, setIsZaloOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isZaloOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsZaloOpen(false);
    window.addEventListener('keydown', onKey);
    const opener = openerRef.current;
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [isZaloOpen]);

  return (
    <>
      <div
        className={`relative rounded-md border-[2.5px] border-[#111] bg-[#FFFDF8] text-[#111] shadow-[0_10px_26px_rgba(17,17,17,0.18)] ${className}`}
        style={{ transform: 'rotate(-1.2deg)' }}
      >
        <div className="tape relative px-5 pb-5 pt-7 md:px-7">
          <p className="caps text-[clamp(1.6rem,3vw,2.4rem)]">{f.tearTitle}</p>
          <p className="mt-2 max-w-[42ch] text-[15px] leading-6 text-[#4A443C]">{f.tearNote}</p>
        </div>
        <div className="flex border-t-2 border-dashed border-[#111]/50">
          <button
            ref={openerRef}
            type="button"
            onClick={() => setIsZaloOpen(true)}
            className={`${TAB} hover:bg-[#1C7FE2]/15`}
            aria-label={`Zalo 0388 307 551`}
          >
            <ChatCircleDots size={22} weight="bold" className="text-[#1C7FE2]" />
            <span className={TAB_TEXT}>Zalo</span>
          </button>
          <a href="tel:0388307551" className={`${TAB} hover:bg-[#3EA83E]/15`} aria-label={`${f.callLabel} 0388 307 551`}>
            <Phone size={22} weight="bold" className="text-[#2E8A2E]" />
            <span className={TAB_TEXT}>0388 307 551</span>
          </a>
          <a
            href="https://www.facebook.com/smizxe/"
            target="_blank"
            rel="noreferrer"
            className={`${TAB} hover:bg-[#7B57F0]/15`}
          >
            <FacebookLogo size={22} weight="bold" className="text-[#7B57F0]" />
            <span className={TAB_TEXT}>Facebook</span>
          </a>
          <a href="mailto:vuonghoanggiang0811@gmail.com" className={`${TAB} hover:bg-[#EE1F8A]/15`} aria-label="Email vuonghoanggiang0811@gmail.com">
            <EnvelopeSimple size={22} weight="bold" className="text-[#D0157A]" />
            <span className={TAB_TEXT}>Email</span>
          </a>
        </div>
      </div>
      <p className="mt-4 break-all text-[14px] font-semibold text-muted">vuonghoanggiang0811@gmail.com</p>

      <AnimatePresence>
        {isZaloOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111]/70 p-4"
            onClick={() => setIsZaloOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.zalo.title}
              initial={{ y: 30, rotate: -4 }}
              animate={{ y: 0, rotate: -1.5 }}
              exit={{ y: 30, rotate: -4, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="tape relative w-full max-w-sm rounded-md border-[2.5px] border-[#111] bg-[#FFFDF8] p-6 text-[#111]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                onClick={() => setIsZaloOpen(false)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111] transition-colors hover:bg-[#111] hover:text-[#F3EDE0]"
                type="button"
                aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
              >
                <X size={16} weight="bold" />
              </button>
              <p className="caps pr-10 text-[1.8rem]">{t.zalo.title}</p>
              <p className="mt-2 text-[14px] leading-6 text-[#4A443C]">{t.zalo.instruction}</p>
              <div className="mt-5 overflow-hidden rounded-sm border-2 border-[#111]">
                <img
                  src="/images/anh-zalo.jpg"
                  alt="Zalo QR code to contact Agency Yangai at 0388 307 551"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="caps mt-5 text-center text-[1.6rem] tabular-nums">0388 307 551</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
