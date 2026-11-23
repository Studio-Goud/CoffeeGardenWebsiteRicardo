"use client";

import { useSeason, type Season } from "@/lib/season";

/* ── Vaste "willekeurige" verdeling, zodat het rustig en gelijkmatig oogt ── */
const PARTICLES = [
  { x: 4, size: 10, dur: 19, delay: -2, drift: 18 },
  { x: 11, size: 7, dur: 23, delay: -14, drift: -12 },
  { x: 19, size: 12, dur: 17, delay: -8, drift: 22 },
  { x: 27, size: 8, dur: 25, delay: -19, drift: -16 },
  { x: 35, size: 10, dur: 20, delay: -5, drift: 14 },
  { x: 44, size: 6, dur: 27, delay: -22, drift: -20 },
  { x: 52, size: 11, dur: 18, delay: -11, drift: 16 },
  { x: 60, size: 8, dur: 24, delay: -1, drift: -14 },
  { x: 68, size: 9, dur: 21, delay: -16, drift: 20 },
  { x: 76, size: 7, dur: 26, delay: -9, drift: -18 },
  { x: 84, size: 12, dur: 19, delay: -13, drift: 12 },
  { x: 92, size: 8, dur: 22, delay: -4, drift: -22 },
  { x: 97, size: 10, dur: 25, delay: -17, drift: 15 },
];

function Pepernoot({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <path
        d="M10 1.5c4.6 0 8.4 3.5 8.4 8.3 0 4.9-3.6 8.6-8.5 8.6S1.6 15 1.6 10.1C1.6 5.2 5.4 1.5 10 1.5z"
        fill="#a8693d"
      />
      <path d="M5.5 7.5c1.4-2.4 4.1-3.5 6.6-2.9" stroke="#d3955f" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="12.5" cy="12" r="0.9" fill="#7c4a29" />
      <circle cx="8" cy="13.5" r="0.7" fill="#7c4a29" />
    </svg>
  );
}

function Snowflake({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <g stroke="#a3b9a0" strokeWidth="1.6" strokeLinecap="round">
        <path d="M10 1.5v17M2.6 5.75l14.8 8.5M2.6 14.25l14.8-8.5" />
        <path d="M7.8 3.2 10 5l2.2-1.8M7.8 16.8 10 15l2.2 1.8" />
      </g>
    </svg>
  );
}

/** Slinger bovenaan: vlaggetjes voor Sint, lampjes voor kerst. */
function Garland({ season }: { season: Exclude<Season, null> }) {
  if (season === "sint") {
    const colors = ["#b3203a", "#d9a63a", "#b3203a", "#f4efe2"];
    return (
      <svg className="w-full h-3.5" preserveAspectRatio="none" viewBox="0 0 400 14" aria-hidden>
        <path d="M0 1.5 Q200 4 400 1.5" stroke="#5f5343" strokeWidth="0.6" fill="none" />
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 10 + 1} 2 L${i * 10 + 9} 2 L${i * 10 + 5} 13 Z`}
            fill={colors[i % colors.length]}
          />
        ))}
      </svg>
    );
  }
  const lights = ["#c8323c", "#e3b34a", "#4f7a4a", "#e3b34a"];
  return (
    <div className="relative h-4 w-full">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 16" aria-hidden>
        <path d="M0 3 Q12.5 8 25 3 T50 3 T75 3 T100 3 T125 3 T150 3 T175 3 T200 3 T225 3 T250 3 T275 3 T300 3 T325 3 T350 3 T375 3 T400 3" stroke="#344530" strokeWidth="0.7" fill="none" />
      </svg>
      <div className="absolute inset-x-0 top-[3px] flex justify-around">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="season-light block w-[7px] h-[10px] rounded-full"
            style={{
              background: lights[i % lights.length],
              boxShadow: `0 0 8px ${lights[i % lights.length]}`,
              animationDelay: `${(i % 5) * -0.7}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Feestelijk laagje over de hele site: slinger bovenaan en een paar
 * vallende pepernoten of sneeuwvlokjes. Klikt nergens doorheen.
 */
export default function SeasonalDecor() {
  const season = useSeason();
  if (!season) return null;

  const Particle = season === "sint" ? Pepernoot : Snowflake;

  return (
    <div aria-hidden className="pointer-events-none">
      <div className="fixed inset-x-0 top-0 z-[60]">
        <Garland season={season} />
      </div>
      <div className="season-fall fixed inset-0 z-40 overflow-hidden">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="season-particle absolute -top-6"
            style={
              {
                left: `${p.x}%`,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                "--drift": `${p.drift}px`,
              } as React.CSSProperties
            }
          >
            <Particle size={p.size + (season === "kerst" ? 2 : 0)} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Mijter of kerstmuts schuin op het logo in de navigatie. */
export function SeasonalHat() {
  const season = useSeason();
  if (!season) return null;

  if (season === "sint") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 26"
        className="season-hat absolute -top-3.5 -left-1 w-6 h-6.5 md:w-6.5 md:h-7 -rotate-[18deg] drop-shadow-sm"
      >
        <path d="M3 24 L3.5 11 C4 6 8 2.5 12 1 C16 2.5 20 6 20.5 11 L21 24 Z" fill="#b3203a" />
        <path d="M3 24 L21 24 L21 21 L3 21 Z" fill="#d9a63a" />
        <path d="M12 6v11M8.5 10.5h7" stroke="#d9a63a" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 1 C10.5 4 10.5 7 12 9" stroke="#8e1a2e" strokeWidth="0.8" fill="none" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 28 24"
      className="season-hat absolute -top-3 -left-2 w-7 h-6 md:w-7.5 md:h-6.5 -rotate-[20deg] drop-shadow-sm"
    >
      <path d="M3 19 C5 9 11 2.5 18 3 C21 3.2 23.5 6 24.5 10 L22 12 C20.5 9.5 19 8.5 17.5 9 L21 19 Z" fill="#c8323c" />
      <rect x="1.5" y="17.5" width="21" height="5" rx="2.5" fill="#fdfcf9" stroke="#e9e3d5" strokeWidth="0.6" />
      <circle cx="23.5" cy="12" r="3" fill="#fdfcf9" stroke="#e9e3d5" strokeWidth="0.6" />
    </svg>
  );
}
