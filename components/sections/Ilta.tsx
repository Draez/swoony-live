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
    otsikko: "Tykkäys on molemminpuolinen",
    teksti: "Vasta nyt voitte viestitellä. Kumpikaan ei jää arvailemaan.",
  },
  {
    klo: "21.41",
    vari: "#FFE27A",
    otsikko: "Kävelet luo",
    teksti: "Hän on samassa huoneessa ja tietää, että tulet.",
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
