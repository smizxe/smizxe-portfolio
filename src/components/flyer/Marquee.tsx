import { CaretDoubleRight } from '@phosphor-icons/react';

interface MarqueeProps {
  words: readonly string[];
  className?: string;
  reverse?: boolean;
}

function Chevron() {
  return (
    <span className="mx-5 inline-flex h-[0.8em] w-[0.8em] shrink-0 items-center justify-center rounded-full border-[3px] border-current md:mx-8">
      <CaretDoubleRight weight="bold" className="h-[0.5em] w-[0.5em]" />
    </span>
  );
}

/** The purple band that repeats the offer between circled chevrons. */
export function Marquee({ words, className = '', reverse = false }: MarqueeProps) {
  const run = [...words, ...words];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <p className="sr-only">{words.join(', ')}</p>
      <div
        aria-hidden="true"
        className="caps flex w-max animate-marquee items-center py-4 text-[clamp(1.6rem,3.4vw,3rem)] md:py-5"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {run.map((w, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span>{w}</span>
                <Chevron />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
