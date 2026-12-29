import { Juliste } from "@/components/Juliste";
import { Lomake } from "@/components/Lomake";

export function Baareille() {
  return (
    <section className="s blue" id="baarit">
      <div className="in bars">
        <Juliste />
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <h2 className="b h2">Baarille: juliste oveen</h2>
          <p className="ld">Ilta pysyy tavallisena. Ei ohjelmaa, ei laitteita, ei maksua pilotin aikana.</p>
          <ul className="bu">
            <li>
              <b>Te</b>
              <span>Juliste oveen ja koodit pöytiin.</span>
            </li>
            <li>
              <b>Me</b>
              <span>Julisteet, sivu ja tuki asiakkaille.</span>
            </li>
            <li>
              <b>Illan jälkeen</b>
              <span>Kerromme, moniko skannasi ja montako mätsiä syntyi.</span>
            </li>
          </ul>
          <Lomake
            tyyppi="baari"
            nappi="Hae pilottibaariksi"
            nappiTyyli={{ background: "#FFB9D2", color: "#1E17B8" }}
            kiitos={
              <p className="b" style={{ fontSize: 32 }}>
                Kiitos! Palaamme asiaan sähköpostitse.
              </p>
            }
          >
            <div>
              <label className="l" htmlFor="bn">
                Baari ja kaupunki
              </label>
              <input id="bn" name="baari" type="text" required />
            </div>
            <div>
              <label className="l" htmlFor="bs">
                Sähköposti
              </label>
              <input id="bs" name="email" type="email" required autoComplete="email" />
            </div>
          </Lomake>
        </div>
      </div>
    </section>
  );
}
