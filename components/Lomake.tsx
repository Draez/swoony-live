"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { seuraa } from "./seuraa";

const LOMAKE_URL = process.env.NEXT_PUBLIC_LOMAKE_URL;
const VIRHE = "Tietojen lähetys ei onnistunut. Kokeile hetken päästä uudelleen.";

type Props = {
  tyyppi: "sinkku" | "baari";
  nappi: string;
  nappiTyyli: CSSProperties;
  alaviite?: ReactNode;
  kiitos: ReactNode;
  children: ReactNode;
};

export function Lomake({ tyyppi, nappi, nappiTyyli, alaviite, kiitos, children }: Props) {
  const [tila, setTila] = useState<"auki" | "lahetetaan" | "valmis">("auki");
  const [virhe, setVirhe] = useState("");
  const ok = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tila === "valmis") ok.current?.focus({ preventScroll: true });
  }, [tila]);

  async function laheta(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (tila !== "auki") return;
    const tiedot: Record<string, FormDataEntryValue> = {
      tyyppi,
      ...Object.fromEntries(new FormData(e.currentTarget)),
      lahde: new URLSearchParams(location.search).get("utm_source") ?? "",
    };
    setVirhe("");

    if (!LOMAKE_URL) {
      // Tuotannossa ei saa väittää, että ilmoittautuminen tallentui, kun vastaanottajaa ei ole.
      if (process.env.NODE_ENV === "production") setVirhe(VIRHE);
      else setTila("valmis");
      return;
    }

    setTila("lahetetaan");
    try {
      const vastaus = await fetch(LOMAKE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tiedot),
      });
      if (!vastaus.ok) throw new Error(String(vastaus.status));
    } catch {
      setVirhe(VIRHE);
      setTila("auki");
      return;
    }
    seuraa("tuolla_ilmoittautui", { tyyppi, ika: tiedot.ika, sukupuoli: tiedot.sukupuoli });
    setTila("valmis");
  }

  return (
    <>
      <form className="f" onSubmit={laheta} hidden={tila === "valmis"}>
        {children}
        <button className="btn" type="submit" style={nappiTyyli} aria-busy={tila === "lahetetaan"}>
          {nappi}
        </button>
        <p className="virhe" role="alert">
          {virhe}
        </p>
        {alaviite}
      </form>
      <div className="ok" hidden={tila !== "valmis"} tabIndex={-1} ref={ok}>
        {kiitos}
        {!LOMAKE_URL && <p className="esik">Esikatselu: tietoja ei tallennettu.</p>}
      </div>
    </>
  );
}
