const rivit = [
  { aihe: "Lauantai", sina: "Keikka", aino: "Keikka" },
  { aihe: "Loma", sina: "Kaupunki", aino: "Kaupunki" },
  { aihe: "Rytmi", sina: "Iltavirkku", aino: "Aamuvirkku" },
  { aihe: "Huumori", sina: "Kuiva", aino: "Kuiva" },
];

export function Vastaukset() {
  return (
    <section className="s blue" data-n="why">
      <div className="in why">
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <h2 className="b h2">Tiedät, mitä sanoa ensin</h2>
          <p className="ld">
            Vastaat kymmeneen kysymykseen. Vastauksista kerromme jokaisen kohdalla, mikä teitä yhdistää ja mistä
            voit aloittaa.
          </p>
          <p className="sm">Kuvaus kertoo teistä, ei kenenkään ulkonäöstä.</p>
        </div>
        <div style={{ color: "#1E17B8", background: "#FFB9D2", borderRadius: 14, padding: "22px 16px 20px" }}>
          <table className="cmp">
            <thead>
              <tr>
                <th scope="col">
                  <span style={{ position: "absolute", clipPath: "inset(50%)" }}>Kysymys</span>
                </th>
                <th scope="col">Sinä</th>
                <th scope="col">Aino</th>
              </tr>
            </thead>
            <tbody>
              {rivit.map(({ aihe, sina, aino }) => (
                <tr key={aihe} className={sina === aino ? "ok" : undefined}>
                  <td>{aihe}</td>
                  <td>{sina}</td>
                  <td>{aino}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="say">Moi. Mikä oli sun kesän paras keikka?</p>
        </div>
      </div>
    </section>
  );
}
