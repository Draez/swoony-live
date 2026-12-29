const vaiheet = [
  {
    klo: "21.12",
    vari: "#FFE27A",
    otsikko: "Skannaat koodin ovella",
    teksti: "Ensimmäisellä kerralla teet profiilin. Siihen menee noin kolme minuuttia.",
  },
  {
    klo: "21.15",
    vari: "#FFFDFE",
    otsikko: "Näet, ketkä ovat täällä",
    teksti: "Lista alkaa niistä, jotka sopivat sinulle parhaiten.",
  },
  {
    klo: "21.40",
    vari: "#BDEBD0",
    otsikko: "Tykkäätte toisistanne",
    teksti: "Vasta nyt voitte viestitellä. Kummankaan ei tarvitse arvailla.",
  },
  {
    klo: "21.41",
    vari: "#FFE27A",
    otsikko: "Menet juttelemaan",
    teksti: "Hän on samassa baarissa ja tietää, että olet tulossa.",
  },
];

export function Ilta() {
  return (
    <section className="s">
      <div className="in">
        <h2 className="b h2">Ilta menee näin</h2>
      </div>
      <div className="in">
        <ol className="nt" data-n>
          {vaiheet.map(({ klo, vari, otsikko, teksti }) => (
            <li key={klo} style={{ background: vari }}>
              <b className="b t">{klo}</b>
              <h3>{otsikko}</h3>
              <p>{teksti}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
