type Posthog = { capture?: (nimi: string, tiedot?: Record<string, unknown>) => void };

/** Lähettää tapahtuman PostHogiin, jos se on ladattu sivulle. Muuten ei tee mitään. */
export function seuraa(nimi: string, tiedot?: Record<string, unknown>) {
  (window as Window & { posthog?: Posthog }).posthog?.capture?.(nimi, tiedot);
}
