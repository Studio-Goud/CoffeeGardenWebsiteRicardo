"use client";

import { useSyncExternalStore } from "react";

/**
 * Feestdagen-thema's. De site is grotendeels statisch gebouwd, dus het
 * seizoen wordt in de browser bepaald (op de klok van de bezoeker, gemeten
 * tegen Nederlandse tijd). Na de einddatum verdwijnt alles vanzelf, zonder
 * nieuwe deploy.
 *
 * Voorvertonen kan met ?seizoen=sint of ?seizoen=kerst achter de URL.
 */
export type Season = "sint" | "kerst" | null;

const SEASONS: { season: Exclude<Season, null>; from: number; until: number }[] = [
  {
    season: "sint",
    from: Date.parse("2026-11-01T00:00:00+01:00"),
    until: Date.parse("2026-12-06T00:00:00+01:00"), // t/m 5 december 23:59
  },
  {
    season: "kerst",
    from: Date.parse("2026-12-06T00:00:00+01:00"),
    until: Date.parse("2027-01-07T00:00:00+01:00"), // t/m 6 januari 2027 23:59
  },
];

export function seasonAt(now: number): Season {
  return SEASONS.find((s) => now >= s.from && now < s.until)?.season ?? null;
}

function currentSeason(): Season {
  const preview = new URLSearchParams(window.location.search).get("seizoen");
  if (preview === "sint" || preview === "kerst") return preview;
  return seasonAt(Date.now());
}

// Elke minuut opnieuw kijken, zodat het thema ook om middernacht wisselt
// als iemand de pagina open laat staan.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/** Huidig seizoen; null tijdens server-render en buiten de feestdagen. */
export function useSeason(): Season {
  return useSyncExternalStore(subscribe, currentSeason, () => null);
}
