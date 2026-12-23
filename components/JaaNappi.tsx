"use client";

import { useState } from "react";
import { seuraa } from "./seuraa";

export function JaaNappi() {
  const [teksti, setTeksti] = useState("Kerro kaverille");

  async function jaa() {
    const url = location.href.split("#")[0];
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: "Tuolla", text: "Kuka täällä sopii sinulle?", url });
      } else {
        await navigator.clipboard.writeText(url);
        setTeksti("Linkki kopioitu");
      }
      seuraa("tuolla_jako");
    } catch (err) {
      // AbortError: käyttäjä sulki jakovalikon itse
      if (!(err instanceof Error && err.name === "AbortError")) setTeksti("Kopioi osoite selaimesta");
    }
  }

  return (
    <button className="btn" type="button" aria-live="polite" onClick={jaa}>
      {teksti}
    </button>
  );
}
