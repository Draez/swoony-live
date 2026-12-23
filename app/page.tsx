import { KasiSymboli, Logo } from "@/components/Kasi";
import { Liike } from "@/components/Liike";
import { Baareille } from "@/components/sections/Baareille";
import { Hero } from "@/components/sections/Hero";
import { Ilta } from "@/components/sections/Ilta";
import { Kysyttya } from "@/components/sections/Kysyttya";
import { Mukaan } from "@/components/sections/Mukaan";
import { Saannot } from "@/components/sections/Saannot";
import { Vastaukset } from "@/components/sections/Vastaukset";

const tietosuojaUrl = process.env.NEXT_PUBLIC_TIETOSUOJA_URL;

export default function Page() {
  return (
    <>
      <KasiSymboli />
      <div className="r">
        <div className="pg">
          <header className="in bar">
            <a
              href="#alku"
              aria-label="Alkuun"
              style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 3 }}
            >
              <Logo fontSize={30} gap={5} kasi={45} />
              <span style={{ fontSize: 15, lineHeight: "20px", fontWeight: 600 }}>Swoonyn tekijöiltä</span>
            </a>
            <a href="#baarit">Baareille</a>
          </header>
          <main id="alku">
            <Hero />
            <Vastaukset />
            <Saannot />
            <Ilta />
            <Mukaan />
            <Kysyttya />
            <Baareille />
          </main>
          <footer>
            <div className="in foot">
              <span>
                <Logo fontSize={26} gap={4} kasi={39} />
              </span>
              <p className="sm">
                Swoony Oy, 3358461-2. Vain täysi-ikäisille. Kuvan ihmiset eivät ole käyttäjiä.
                {tietosuojaUrl && (
                  <span>
                    {" "}
                    <a href={tietosuojaUrl}>Tietosuoja</a>
                  </span>
                )}
              </p>
            </div>
          </footer>
        </div>
      </div>
      <Liike />
    </>
  );
}
