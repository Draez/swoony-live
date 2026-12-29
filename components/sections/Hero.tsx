import Image from "next/image";
import { Kasi } from "@/components/Kasi";
import ainoEetu from "@/public/aino-eetu.webp";
import baari from "@/public/baari.webp";

/** Esimerkkinäkymä puhelimessa. Mitat ovat cqw-yksiköissä, joten näkymä skaalautuu puhelimen leveyden mukaan. */
function Puhelin() {
  return (
    <div className="pu">
      <div
        className="puk"
        role="img"
        aria-label="Viba puhelimessa: Aino tykkäsi takaisin. Hän on täällä juuri nyt. Missä nähdään? Vaihtoehdot: tiskillä, narikalla, terassilla tai pöydässä."
      >
        <div className="pun">
          <div className="puy">
            <svg viewBox="0 0 16 14" fill="none" stroke="#1E17B8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 7H2M7.2 1.5 1.7 7l5.5 5.5" />
            </svg>
            <span className="b pug">
              Viba
              <span>
                <Kasi width="100%" />
              </span>
            </span>
          </div>
          <div className="puf">
            <Image src={ainoEetu} alt="" unoptimized />
          </div>
          <p className="b puo">Aino tykkäsi takaisin.</p>
          <p className="pul">Hän on täällä juuri nyt. Missä nähdään?</p>
          <div className="puv">
            <span>Tiskillä</span>
            <span>Narikalla</span>
            <span>Terassilla</span>
            <span>Pöydässä</span>
          </div>
          <span className="pub">Kerro Ainolle</span>
          <span className="pua">Kirjoitan mieluummin</span>
        </div>
      </div>
      <p className="pue">Esimerkki</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="herob">
      <div className="in top">
        <h1 className="b hh">
          <span className="pr">Kuka täällä</span> <span className="pr">sopii sinulle?</span>
        </h1>
        <div className="act" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <p className="ld">
            Skannaa koodi baarin ovella. Näet, ketkä paikalla ovat sinkkuja, miksi sopisitte yhteen ja miten jutun saa
            alkuun.
          </p>
          <div className="go">
            <span className="gh">
              <Kasi width={76} />
            </span>
            <a className="btn" href="#mukaan" data-cta>
              Haluan tietää, missä
            </a>
          </div>
        </div>
      </div>
      <div className="ph">
        <div className="win">
          <div className="strip s1" />
          <div className="strip s2" />
          {/* unoptimized: rasterikuva kasvaa ja pehmenee, jos se pakataan uudelleen (505 kt -> 780-870 kt) */}
          <Image src={baari} alt="Ihmisiä juttelemassa baaritiskin ääressä" preload unoptimized />
        </div>
      </div>
      <Puhelin />
    </section>
  );
}
