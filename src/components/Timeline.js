
import { useEffect } from "react";
import "../styles/timeline.css";

const dogadaji = [
  {
    godina: "1998. – 2002.",
    naslov: "Zrakoplovna tehnička škola Rudolfa Perešina",
    opis:
      "Svoje srednjoškolsko obrazovanje završio sam u Zrakoplovnoj tehničkoj školi Rudolfa Perešina u Velikoj Gorici.",
    kategorija: "VELIKA GORICA",
  },
  {
    godina: "2003. – 2015.",
    naslov: "Radio Antena Zagreb",
    opis:
      "Radio je postao važan dio mog profesionalnog života. Radio sam kao tonski operater, snimao i montirao priloge i emisije, izrađivao džinglove te sudjelovao u realizaciji programa i prijenosima s terena.",
    kategorija: "RADIO ANTENA ZAGREB",
  },
  {
    godina: "Ljeto 2006.",
    naslov: "Narodni vez",
    opis:
      "Napravio sam prve voditeljske korake u nedjeljnoj jutarnjoj emisiji Narodni vez, koju sam radio s Dragom Rubalom.",
    kategorija: "NARODNI RADIO",
  },
  {
    godina: "2006.",
    naslov: "Zvuci moga kraja",
    opis:
      "Postao sam dio emisije Zvuci moga kraja na Narodnom radiju, u kojoj sam surađivao s Dragom Rubalom kao suvoditelj.",
    kategorija: "NARODNI RADIO",
  },
  {
    godina: "2008.",
    naslov: "Rubala Show",
    opis:
      "Zakoračio sam i u televizijski svijet sudjelovanjem u emisiji Rubala Show, čime je započelo novo poglavlje mog rada pred kamerama.",
    kategorija: "TELEVIZIJSKI POČECI",
  },
  {
    godina: "2015.",
    naslov: "Nedjelja popodne uz Dragu Rubalu",
    opis:
      "Vratio sam se na male ekrane kao suvoditelj i producent emisije Nedjelja popodne uz Dragu Rubalu.",
    kategorija: "Z1 TELEVIZIJA",
  },
  {
    godina: "2018.",
    naslov: "Rubala Show",
    opis:
      "Nastavljeno je emitiranje emisije Rubala Show na Z1 televiziji, a ja sam nastavio razvijati svoje televizijsko iskustvo.",
    kategorija: "Z1 TELEVIZIJA",
  },
  {
    godina: "2022.",
    naslov: "Glazbena ordinacija",
    opis:
      "Pokrenuta je Glazbena ordinacija, emisija posvećena glazbi, izvođačima i razgovorima o glazbenim temama.",
    kategorija: "Z1 TELEVIZIJA",
  },
  {
    godina: "Rujan 2025.",
    naslov: "Novo poglavlje na Z1 televiziji",
    opis:
      "Preuzeo sam voditeljsku ulogu u emisijama Rubala Show i Glazbena ordinacija, nastavljajući njihov razvoj kroz vlastiti urednički i voditeljski pristup.",
    kategorija: "Z1 TELEVIZIJA",
  },
  {
    godina: "Siječanj 2026.",
    naslov: "Uhvati ritam uz Domagoja Rojka",
    opis:
      "Nedjeljna emisija dobila je novo ime – Uhvati ritam uz Domagoja Rojka. Time je započelo novo poglavlje emisije i mog televizijskog rada.",
    kategorija: "Z1 TELEVIZIJA",
  },
  {
    godina: "Ožujak 2026.",
    naslov: "Glazbeni ringišpil",
    opis:
      "Započeo sam novi televizijski angažman u emisiji Glazbeni ringišpil, posvećenoj glazbi i izvođačima.",
    kategorija: "DMC TELEVIZIJA",
  },
  {
    godina: "Listopad 2026.",
    naslov: "Zvuci moga kraja",
    opis:
      "Vratio sam se radijskom programu i nastavio priču emisije Zvuci moga kraja, koja je obilježila i moje prve voditeljske korake još 2006. godine.",
    kategorija: "RADIO BANOVINA",
  },
];

function Timeline() {
  useEffect(() => {
    const timeline = document.querySelector(".timeline");
    const stavke = document.querySelectorAll(".timeline-stavka");

    if (!timeline) return;

    // Postupno iscrtavanje središnje linije
    const azurirajLiniju = () => {
      const rect = timeline.getBoundingClientRect();

      const napredak =
        (window.innerHeight - rect.top) /
        (rect.height + window.innerHeight * 0.1);

      const postotak = Math.min(1, Math.max(0, napredak));

      timeline.style.setProperty(
        "--timeline-progress",
        postotak
      );
    };

    azurirajLiniju();

    window.addEventListener("scroll", azurirajLiniju, {
      passive: true,
    });

    window.addEventListener("resize", azurirajLiniju);

    // Pojavljivanje kartica pri dolasku u vidljivi dio ekrana
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("timeline-stavka-vidljiva");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    stavke.forEach((stavka) => observer.observe(stavka));

    return () => {
      window.removeEventListener("scroll", azurirajLiniju);
      window.removeEventListener("resize", azurirajLiniju);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="vremenska-crta">
      <div className="container">
        <div className="timeline-uvod">
          <h2>Moj profesionalni put</h2>

          <span className="timeline-naslov-crta"></span>

          <p>
            Svaka godina donijela je novo iskustvo, susret i priču.
            Ovo su trenuci koji su oblikovali moj put kroz svijet
            radija i televizije.
          </p>
        </div>

        <div className="timeline">
          {dogadaji.map((dogadaj, index) => (
            <article
              className="timeline-stavka"
              key={`${dogadaj.godina}-${index}`}
            >
              <span className="timeline-tocka"></span>

              <div className="timeline-kartica">
                <span className="timeline-kategorija">
                  {dogadaj.kategorija}
                </span>

                <p className="timeline-godina">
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
          <p>
            Od prvih radijskih koraka do televizijskih i radijskih
            projekata – moja priča se nastavlja.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
