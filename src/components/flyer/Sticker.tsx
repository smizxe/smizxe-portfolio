import type { CSSProperties, ReactNode } from 'react';

interface StickerProps {
  children: ReactNode;
  /** Resting angle in degrees. */
  rotate?: number;
  className?: string;
  style?: CSSProperties;
  /** Speech-bubble tail on the given side. */
  tail?: 'left' | 'right';
}

/**
 * A die-cut sticker. It leans up to 3deg toward the cursor through the
 * --mx custom property that the page writes on <html> (see useFlyerMotion).
 */
export function Sticker({ children, rotate = -4, className = '', style, tail }: StickerProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
      style={{
        transform: `rotate(calc(${rotate}deg + var(--mx, 0) * 3deg))`,
        transition: 'transform 0.25s ease-out',
        ...style,
      }}
    >
      <span className="relative inline-block rounded-[14px] border-[2.5px] border-[#111] bg-[#111] px-4 py-2 text-[clamp(1rem,1.8vw,1.6rem)] font-black uppercase italic leading-none tracking-[-0.01em] text-[#F3EDE0] shadow-[0_4px_10px_rgba(17,17,17,0.25)]">
        {children}
        {tail ? (
          <svg
            viewBox="0 0 20 16"
            className={`absolute -bottom-[13px] h-4 w-5 text-[#111] ${tail === 'left' ? 'left-4' : 'right-4 -scale-x-100'}`}
          >
            <path d="M0 0 L20 0 L4 16 Z" fill="currentColor" />
          </svg>
        ) : null}
      </span>
    </span>
  );
}
