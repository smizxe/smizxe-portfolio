'use client';

import type { Dict, Lang } from '../../data/i18n';
import LeadForm from '../LeadForm';
import ContactLinks from '../ContactLinks';
import { TornEdge } from '../flyer/TornEdge';
import { OldPoster } from '../flyer/Collage';
import { Sticker } from '../flyer/Sticker';

interface ContactProps {
  t: Dict;
  lang: Lang;
}

export function Contact({ t, lang }: ContactProps) {
  return (
    <section id="contact" className="relative overflow-hidden bg-magenta">
      <TornEdge seed={74} flip className="relative z-10 text-paper" />
      <span className="speckle" />
      <OldPoster word="BRIEF" color="#FF6A00" seed={206} rotate={5} className="bottom-[6%] right-[-4%] hidden h-[300px] w-[52%] lg:block" />
      <OldPoster word="ZALO" color="#7B57F0" seed={207} rotate={-6} className="bottom-[-8%] left-[-6%] h-[200px] w-[60%] lg:w-[30%]" />
      <div className="shell relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="caps text-[clamp(2.6rem,6vw,5.4rem)] text-[#111]">{t.contact.title}</h2>
          <p className="mt-6 max-w-[48ch] text-[17px] font-medium leading-8 text-[#111]/85">{t.contact.subtitle}</p>
          <div className="mt-10 max-w-[460px] [&>p]:text-[#111]/80">
            <ContactLinks lang={lang} />
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <LeadForm lang={lang} variant="full" formId="contact-form" />
          <Sticker rotate={-7} tail="right" className="-bottom-10 right-6 hidden lg:block">
            {t.flyer.stickers.send}
          </Sticker>
        </div>
      </div>
    </section>
  );
}
