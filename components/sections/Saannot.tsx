const saannot = [
  ["Vain paikalla olevat näkevät sinut", "Kukaan ei voi selata sinua kotisohvalta."],
  ["Vuorokauden päästä katoat listalta", "Mätsit ja viestit jäävät teille."],
  ["Tykkäyksesi pysyy salassa", "Hän saa tietää siitä vain, jos tykkää takaisin."],
  ["Piiloudut yhdellä napautuksella", "Voit myös estää ja ilmoittaa kenet tahansa."],
  ["Vain baareissa, joissa on ikäraja", "Ovella tarkistetaan ikä, ja jokainen vahvistaa puhelinnumeronsa."],
];

export function Saannot() {
  return (
    <section className="s">
      <div className="in rg">
        <h2 className="b h2">Vain täällä, vain tänään</h2>
        <ul className="ru" data-n>
          {saannot.map(([otsikko, teksti]) => (
            <li key={otsikko}>
              <h3>{otsikko}</h3>
              <p>{teksti}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
