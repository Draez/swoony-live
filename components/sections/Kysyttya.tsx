const kysymykset = [
  [
    "Onko tämä sinkkuilta?",
    "Ei. Baari on auki niin kuin aina, esimerkiksi tavallisena lauantaina. Mukana ovat vain ne, jotka skannaavat koodin.",
  ],
  [
    "Entä jos paikalla on vain muutama sinkku?",
    "Silloin lista on lyhyt, ja sanomme sen suoraan. Voit katsoa uudelleen myöhemmin samana iltana, kun väkeä on tullut lisää.",
  ],
  ["Pitääkö ladata sovellus?", "Ei. Koodi avaa sivun puhelimesi selaimeen."],
  [
    "Voiko mukaan tulla kaverin kanssa?",
    "Voi, ja kannattaa. Varattu kaveri voi olla mukana illassa ilman profiilia.",
  ],
  ["Kuka tämän tekee?", "Swoony Oy, suomalainen yritys, joka tekee myös deittipalvelu Swoonya."],
];

export function Kysyttya() {
  return (
    <section className="s">
      <div className="in fqg">
        <h2 className="b h2" style={{ marginBottom: 26 }}>
          Kysyttyä
        </h2>
        <div className="fq">
          {kysymykset.map(([kysymys, vastaus]) => (
            <details key={kysymys}>
              <summary>
                {kysymys}
                <span aria-hidden="true" className="pl" style={{ display: "flex", flex: "none" }}>
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    stroke="#1E17B8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  >
                    <path d="M14 4v20M4 14h20" />
                  </svg>
                </span>
              </summary>
              <p>{vastaus}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
