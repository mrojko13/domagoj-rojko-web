
import "../styles/timeline.css";

const dogadaji = [
  {
    godina: "1998. – 2002.",
    kategorija: "OBRAZOVANJE",
    naslov: "Zrakoplovna tehnička škola",
    opis: "Obrazovanje u Zrakoplovnoj tehničkoj školi Rudolfa Perešina u Velikoj Gorici. Prvi koraci profesionalnog puta u tehničkom području.",
  },
  {
    godina: "2003. – 2015.",
    kategorija: "RADIO I PRODUKCIJA",
    naslov: "Radio Antena Zagreb",
    opis: "Rad kao tonski operater. Snimanje i montaža emisija, vijesti i priloga, tonska realizacija programa uživo, produkcija reklama i terenski radijski prijenosi.",
  },
  {
    godina: "Ljeto 2006.",
    kategorija: "PRVI VODITELJSKI ANGAŽMAN",
    naslov: "Narodni vez – Narodni radio",
    opis: "Početak voditeljskog rada u nedjeljnoj jutarnjoj emisiji Narodni vez, uz Dragu Rubalu.",
  },
  {
    godina: "2006.",
    kategorija: "RADIJSKA EMISIJA",
    naslov: "Zvuci moga kraja",
    opis: "Početak rada na emisiji koja se emitirala petkom navečer na Narodnom radiju. Drago Rubala bio je voditelj, a Domagoj Rojko suvoditelj.",
  },
  {
    godina: "2008.",
    kategorija: "TELEVIZIJA",
    naslov: "Rubala Show",
    opis: "Prvi televizijski angažman i ulazak u svijet televizijskog programa kroz emisiju Rubala Show.",
  },
  {
    godina: "2015.",
    kategorija: "Z1 TELEVIZIJA",
    naslov: "Nedjelja popodne uz Dragu Rubalu",
    opis: "Nakon televizijske pauze nastavlja se suradnja na Z1 televiziji. Domagoj Rojko sudjeluje kao suvoditelj i producent emisije.",
  },
  {
    godina: "2018.",
    kategorija: "Z1 TELEVIZIJA",
    naslov: "Rubala Show",
    opis: "Nastavak televizijskog projekta Rubala Show, s nedjeljnim emitiranjem od 19:55 sati.",
  },
  {
    godina: "2022.",
    kategorija: "Z1 TELEVIZIJA",
    naslov: "Glazbena ordinacija",
    opis: "Početak emitiranja Glazbene ordinacije subotom od 20 sati. Emisija donosi razgovore s glazbenicima i priče iz svijeta glazbe.",
  },
  {
    godina: "Rujan 2025.",
    kategorija: "SAMOSTALNO VODITELJSTVO",
    naslov: "Rubala Show – samostalno voditeljstvo",
    opis: "Preuzimanje samostalnog vođenja emisije Rubala Show na Z1 televiziji i novi korak u profesionalnom razvoju.",
    istaknuto: true,
  },
  {
    godina: "Rujan 2025.",
    kategorija: "SAMOSTALNO VODITELJSTVO",
    naslov: "Glazbena ordinacija – samostalno voditeljstvo",
    opis: "Samostalno vođenje Glazbene ordinacije i nastavak predstavljanja glazbenih izvođača, njihovih pjesama i priča.",
    istaknuto: true,
  },
  {
    godina: "Siječanj 2026.",
    kategorija: "NOVI VODITELJSKI PROJEKT",
    naslov: "Uhvati ritam uz Domagoja Rojka",
    opis: "Nedjeljna emisija dobiva novi naziv i nastavlja se kao samostalni voditeljski projekt.",
    istaknuto: true,
  },
  {
    godina: "Ožujak 2026.",
    kategorija: "DMC TELEVIZIJA",
    naslov: "Glazbeni ringišpil",
    opis: "Početak rada na DMC televiziji i novom glazbenom televizijskom projektu posvećenom izvođačima i glazbi.",
    istaknuto: true,
  },
  {
    godina: "Listopad 2026.",
    kategorija: "RADIO BANOVINA",
    naslov: "Zvuci moga kraja",
    opis: "Novi radijski angažman na Radio Banovini i nastavak priče emisije Zvuci moga kraja.",
    istaknuto: true,
  },
];

function Timeline() {
  return (
    <section className="vremenska-crta">
      <div className="container">
        <div className="vremenska-crta-naslov">
          <p className="nadnaslov">MOJ PROFESIONALNI PUT</p>

          <h2>Priča kroz godine</h2>

          <p>
            Od prvih koraka u radijskoj produkciji do
            samostalnih televizijskih i radijskih emisija.
            Put obilježen glazbom, ljudima i pričama.
          </p>
        </div>

        <div className="timeline">
          {dogadaji.map((dogadaj, index) => (
            <article
              className={`timeline-stavka ${
                dogadaj.istaknuto ? "timeline-istaknuto" : ""
              }`}
              key={`${dogadaj.godina}-${index}`}
            >
              <span
                className="timeline-tocka"
                aria-hidden="true"
              />

              <div className="timeline-kartica">
                <span className="timeline-kategorija">
                  {dogadaj.kategorija}
                </span>

                <p className="timeline-razdoblje">
                  {dogadaj.godina}
                </p>

                <h3>{dogadaj.naslov}</h3>

                <p className="timeline-opis">
                  {dogadaj.opis}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="timeline-zakljucak">
          <span className="timeline-zakljucak-crta" />

          <h3>Priča se nastavlja...</h3>

          <p>
            Od prvih radijskih koraka do samostalnih
            televizijskih i radijskih projekata –
            glazba, ljudi i nove priče ostaju u središtu
            mog profesionalnog puta.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
