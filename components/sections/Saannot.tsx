const saannot = [
  ["Vain paikalla olevat näkevät sinut", "Kukaan ei voi selata profiiliasi kotisohvalta."],
  ["Vuorokauden päästä katoat listalta", "Mätsit ja viestit säilyvät."],
  ["Tykkäyksesi pysyy salassa", "Toinen saa tietää siitä vain, jos tykkää takaisin."],
  ["Pääset piiloon yhdellä napautuksella", "Voit myös estää kenet tahansa tai tehdä ilmoituksen."],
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
