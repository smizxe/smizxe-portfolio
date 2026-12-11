import { tornEdgePath, stripPath } from './paper';

interface TornEdgeProps {
  seed: number;
  /** Tailwind text-* class; the paper is drawn in currentColor. */
  className?: string;
  flip?: boolean;
}

/** A deckle tear that ends one field and starts the next. Purely decorative. */
export function TornEdge({ seed, className = '', flip = false }: TornEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-7 w-full md:h-10 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path d={tornEdgePath(seed)} fill="currentColor" />
    </svg>
  );
}

/** A torn paper strip drawn behind its content. */
export function PaperStrip({ seed, className = '' }: { seed: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <path d={stripPath(seed)} fill="currentColor" />
    </svg>
  );
}
