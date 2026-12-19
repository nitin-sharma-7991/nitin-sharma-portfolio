/**
 * Inline SVG stand-in for the 3D core. Shown while the 3D chunk loads,
 * and permanently if WebGL is unavailable.
 */
export default function CoreFallback({ still = false }) {
  return (
    <div className="absolute left-1/2 top-[30%] w-[min(62vw,320px)] -translate-x-1/2 -translate-y-1/2 lg:left-[65%] lg:top-1/2 lg:w-[min(30vw,380px)]">
      <svg viewBox="0 0 200 200" role="img" aria-label="Modular System Core" className="h-auto w-full">
        <defs>
          <radialGradient id="cf-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'var(--color-accent)', stopOpacity: 0.45 }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-accent)', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="70" fill="url(#cf-glow)" className={still ? '' : 'animate-breathe'} />
        {/* gimbal rings */}
        <ellipse cx="100" cy="100" rx="86" ry="26" fill="none" className="stroke-accent" strokeWidth="1.6" transform="rotate(-14 100 100)" opacity="0.9" />
        <ellipse cx="100" cy="100" rx="30" ry="92" fill="none" className="stroke-accent" strokeWidth="1.4" transform="rotate(28 100 100)" opacity="0.75" />
        {/* housing: isometric cube */}
        <path d="M100 52 141.6 76v48L100 148l-41.6-24V76Z" className="fill-surface stroke-muted/50" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M58.4 76 100 100l41.6-24M100 100v48" fill="none" className="stroke-muted/50" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M100 58 135 78 100 98 65 78Z" className="fill-muted/15" />
        {/* plate LEDs */}
        <path d="M68 118l14 8M118 126l14-8" className="stroke-accent" strokeWidth="2" strokeLinecap="round" />
        {/* core glint */}
        <path d="M100 84l9 9-9 9-9-9Z" className={`fill-accent ${still ? '' : 'animate-breathe'}`} />
      </svg>
    </div>
  )
}
