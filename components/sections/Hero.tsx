import Image from "next/image";
import { Kasi } from "@/components/Kasi";
import baari from "@/public/baari.webp";

export function Hero() {
  return (
    <section className="herob">
      <div className="in top">
        <h1 className="b hh">
          <span className="pr">Kuka täällä</span> <span className="pr">sopii sinulle?</span>
        </h1>
        <div className="act" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <p className="ld">
            Skannaa koodi baarin ovella. Näet paikalla olevat sinkut, miksi sopisitte yhteen ja mistä aloittaa
            juttelu.
          </p>
          <div className="go">
            <span className="gh">
              <Kasi width={76} />
            </span>
            <a className="btn" href="#mukaan" data-cta>
              Haluan kuulla, missä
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
      <div className="tk">
        <div className="tki">
          <div className="tkh">
            <p className="b" style={{ fontSize: 32 }}>
              Aino ja Eetu
            </p>
            <p className="sm" style={{ fontWeight: 700 }}>
              Esimerkki
            </p>
          </div>
          <div className="tkb">
            <p style={{ fontSize: 19, lineHeight: "28px", fontWeight: 600 }}>
              Kumpikin käy keikoilla joka viikko ja valitsee kaupunkiloman ennen rantaa.
            </p>
            <p>Aloita tästä: mikä oli kesän paras keikka?</p>
          </div>
        </div>
      </div>
    </section>
  );
}
