'use client';

import { useState } from 'react';
import { ArrowRight, CaretDown, CircleNotch, Check, User, ChatCircleDots, Sparkle } from '@phosphor-icons/react';
import { motion } from 'motion/react';

import { i18n } from '../data/i18n';

const LEAD_FORM_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT;

interface LeadFormProps {
  lang: 'vi' | 'en';
  /** ticket: the one-row hero panel; full: the contact sheet with a message. */
  variant?: 'ticket' | 'full';
  className?: string;
  formId?: string;
}

type Status = 'idle' | 'invalid' | 'sending' | 'sent' | 'error';

export default function LeadForm({ lang, variant = 'full', className = '', formId = 'lead-form' }: LeadFormProps) {
  const t = i18n[lang].leadForm;
  const f = i18n[lang].flyer;
  const [status, setStatus] = useState<Status>('idle');
  const [formData, setFormData] = useState({ name: '', contact: '', needs: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error' || status === 'invalid') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const missing = (['name', 'contact'] as const).find((k) => !formData[k].trim());
    if (missing) {
      setStatus('invalid');
      (e.currentTarget.elements.namedItem(missing) as HTMLInputElement | null)?.focus();
      return;
    }
    setStatus('sending');
    try {
      if (!LEAD_FORM_ENDPOINT) throw new Error('Missing NEXT_PUBLIC_LEAD_FORM_ENDPOINT');
      const data = new FormData();
      data.append('name', formData.name);
      data.append('contact', formData.contact);
      data.append('needs', formData.needs);
      data.append('message', formData.message);
      data.append('timestamp', new Date().toISOString());
      await fetch(LEAD_FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', body: data });
      setStatus('sent');
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  const errorText =
    lang === 'vi'
      ? 'Chưa gửi được. Thử lại, hoặc nhắn Zalo 0388 307 551.'
      : 'That did not send. Try again, or message Zalo 0388 307 551.';

  const invalidText =
    lang === 'vi'
      ? 'Điền tên và số điện thoại / Zalo để Yangai liên hệ lại nhé.'
      : 'Add your name and phone / Zalo so Yangai can reach you.';
  const message = status === 'error' ? errorText : status === 'invalid' ? invalidText : null;
  const sending = status === 'sending';
  const submitLabel = sending ? t.submitting : variant === 'ticket' ? i18n[lang].hero.secondaryCta : t.submit;

  const submitButton = (
    <button type="submit" disabled={sending} className="pill w-full shrink-0 md:w-auto">
      {sending ? <CircleNotch className="animate-spin" size={18} weight="bold" /> : null}
      {submitLabel}
      {!sending ? <ArrowRight size={18} weight="bold" /> : null}
    </button>
  );

  const needsSelect = (
    <div className="relative">
      <select
        id={`${formId}-needs`}
        name="needs"
        value={formData.needs}
        onChange={handleChange}
        className="field cursor-pointer"
      >
        <option value="">{t.needsOptions.default}</option>
        <option value="web">{t.needsOptions.web}</option>
        <option value="app">{t.needsOptions.app}</option>
        <option value="ai">{t.needsOptions.ai}</option>
        <option value="other">{t.needsOptions.other}</option>
      </select>
      <CaretDown size={16} weight="bold" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink" />
    </div>
  );

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ rotate: -2, scale: 0.97 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className={`flex flex-col items-start gap-3 rounded-lg border-[2.5px] border-[#111] bg-card p-6 md:flex-row md:items-center md:gap-5 md:p-7 ${className}`}
        role="status"
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[2.5px] border-[#111] bg-grass text-[#111]">
          <Check size={26} weight="bold" />
        </span>
        <div>
          <p className="caps text-[clamp(1.5rem,2.6vw,2.1rem)]">{t.successTitle}</p>
          <p className="mt-1.5 max-w-[52ch] text-[15px] leading-7 text-muted">{t.successDesc}</p>
        </div>
      </motion.div>
    );
  }

  if (variant === 'ticket') {
    return (
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label={f.ticketTitle}
        className={`rounded-lg border-[2.5px] border-[#111] bg-card p-3 shadow-[0_14px_34px_rgba(17,17,17,0.22)] md:p-3.5 ${className}`}
      >
        <div className="flex flex-col md:flex-row md:items-center">
          <label className="flex flex-1 items-center gap-3 border-b-2 border-ink/10 px-3 py-3 md:border-b-0 md:border-r-2">
            <User size={22} weight="bold" className="shrink-0 text-grape" />
            <span className="flex w-full flex-col">
              <span className="field-label">{t.name}</span>
              <input
                type="text"
                name="name"
                required
                aria-invalid={status === 'invalid' && !formData.name.trim()}
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                className="field"
              />
            </span>
          </label>
          <label className="flex flex-1 items-center gap-3 border-b-2 border-ink/10 px-3 py-3 md:border-b-0 md:border-r-2">
            <ChatCircleDots size={22} weight="bold" className="shrink-0 text-magenta" />
            <span className="flex w-full flex-col">
              <span className="field-label">{t.contact}</span>
              <input
                type="tel"
                name="contact"
                required
                aria-invalid={status === 'invalid' && !formData.contact.trim()}
                autoComplete="tel"
                value={formData.contact}
                onChange={handleChange}
                placeholder={t.contactPlaceholder}
                className="field"
              />
            </span>
          </label>
          <div className="flex flex-1 items-center gap-3 px-3 py-3">
            <Sparkle size={22} weight="bold" className="shrink-0 text-grass" />
            <span className="flex w-full flex-col">
              <label htmlFor={`${formId}-needs`} className="field-label">
                {t.needs}
              </label>
              {needsSelect}
            </span>
          </div>
          <div className="px-1 pb-1 pt-2 md:p-0 md:pl-2">{submitButton}</div>
        </div>
        {message ? (
          <p role="alert" className="px-3 pb-1 pt-2 text-[14px] font-semibold text-[#B32E0C] dark:text-flame">
            {message}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-lg border-[2.5px] border-[#111] bg-card p-6 shadow-[0_14px_34px_rgba(17,17,17,0.18)] md:p-9 ${className}`}
    >
      <p className="caps text-[clamp(1.7rem,3vw,2.5rem)]">{t.title}</p>
      <p className="mt-3 max-w-[52ch] text-[15px] leading-7 text-muted">{t.description}</p>

      <div className="mt-8 grid gap-x-6 gap-y-5 md:grid-cols-2">
        <label className="flex flex-col gap-1.5 border-b-2 border-ink/15 pb-2 focus-within:border-grape">
          <span className="field-label">{t.name}</span>
          <input
            type="text"
            id={`${formId}-name`}
            name="name"
            required
            aria-invalid={status === 'invalid' && !formData.name.trim()}
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t.namePlaceholder}
            className="field"
          />
        </label>
        <label className="flex flex-col gap-1.5 border-b-2 border-ink/15 pb-2 focus-within:border-grape">
          <span className="field-label">{t.contact}</span>
          <input
            type="tel"
            id={`${formId}-contact`}
            name="contact"
            required
            aria-invalid={status === 'invalid' && !formData.contact.trim()}
            autoComplete="tel"
            value={formData.contact}
            onChange={handleChange}
            placeholder={t.contactPlaceholder}
            className="field"
          />
        </label>
        <div className="flex flex-col gap-1.5 border-b-2 border-ink/15 pb-2 focus-within:border-grape md:col-span-2">
          <label htmlFor={`${formId}-needs`} className="field-label">
            {t.needs}
          </label>
          {needsSelect}
        </div>
        <label className="flex flex-col gap-1.5 border-b-2 border-ink/15 pb-2 focus-within:border-grape md:col-span-2">
          <span className="field-label">{t.message}</span>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder={t.messagePlaceholder}
            className="field resize-none"
          />
        </label>
      </div>

      {message ? (
        <p role="alert" className="mt-5 text-[14px] font-semibold text-[#B32E0C] dark:text-flame">
          {message}
        </p>
      ) : null}
      <div className="mt-7">{submitButton}</div>
    </form>
  );
}
