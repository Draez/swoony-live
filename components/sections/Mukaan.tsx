import { JaaNappi } from "@/components/JaaNappi";
import { Kasi } from "@/components/Kasi";
import { Lomake } from "@/components/Lomake";

const iat = ["18–24", "25–34", "35–44", "45+"];
const sukupuolet = ["Nainen", "Mies", "Muu"];

function Valinnat({ nimi, arvot }: { nimi: string; arvot: string[] }) {
  return arvot.map((arvo) => (
    <label key={arvo}>
      <input type="radio" name={nimi} value={arvo} />
      <span>{arvo}</span>
    </label>
  ));
}

export function Mukaan() {
  return (
    <section id="mukaan">
      <div className="in" style={{ paddingLeft: 12, paddingRight: 12 }}>
        <div className="join">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <h2 className="b h2">Missä koodi on ovella?</h2>
            <p className="ld">
              Pilotti käynnistyy alkuvuodesta 2027 yhdessä baarissa, todennäköisesti pääkaupunkiseudulla. Jätä
              sähköpostisi, niin kerromme, missä.
            </p>
            <p className="sm" style={{ fontWeight: 600 }}>
              Skannaaminen on ilmaista.
            </p>
          </div>
          <div>
            <Lomake
              tyyppi="sinkku"
              nappi="Haluan tietää, missä"
              nappiTyyli={{ width: "100%" }}
              alaviite={<p className="sm">Käytämme tietojasi vain pilotin järjestämiseen.</p>}
              kiitos={
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <Kasi width={150} />
                  <p className="b" style={{ fontSize: 40 }}>
                    Olet listalla.
                  </p>
                  <p className="ld">Lähetämme sähköpostin, kun koodi on ensimmäisen baarin ovella.</p>
                  <JaaNappi />
                </div>
              }
            >
              <fieldset>
                <legend>Ikä</legend>
                <div className="ch c4">
                  <Valinnat nimi="ika" arvot={iat} />
                </div>
              </fieldset>
              <fieldset>
                <legend>Olen</legend>
                <div className="ch">
                  <Valinnat nimi="sukupuoli" arvot={sukupuolet} />
                </div>
              </fieldset>
              <div>
                <label className="l" htmlFor="sp">
                  Sähköposti
                </label>
                <input id="sp" name="email" type="email" required autoComplete="email" />
              </div>
              <label className="ck">
                <input type="checkbox" name="k18" value="1" required />
                Olen täyttänyt 18 vuotta
              </label>
            </Lomake>
          </div>
        </div>
      </div>
    </section>
  );
}
