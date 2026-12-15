
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import "../styles/kviz.css";

const pitanja = [
  {
    pitanje: "Koji je poznati hrvatski folklorni ansambl osnovan 1949. godine?",
    odgovori: ["LADO", "Zagreb", "Linđo", "Slavonske lole"],
    tocno: 0,
    objasnjenje:
      "Ansambl LADO osnovan je 1949. godine. Njegova je zadaća očuvanje i predstavljanje hrvatske tradicijske glazbe, plesova, pjesama i narodnih nošnji.",
  },
  {
    pitanje:
      "Koji je tradicionalni ples posebno poznat u sjeverozapadnoj i središnjoj Hrvatskoj?",
    odgovori: ["Moreška", "Drmeš", "Linđo", "Poskočica"],
    tocno: 1,
    objasnjenje:
      "Drmeš je jedan od najpoznatijih tradicijskih plesova sjeverozapadne i središnje Hrvatske, prepoznatljiv po živahnom ritmu i karakterističnom podrhtavanju tijela.",
  },
  {
    pitanje:
      "Koji je hrvatski pjevač dobio nadimak „Slavonski trubadur”?",
    odgovori: [
      "Miroslav Škoro",
      "Kićo Slabinac",
      "Zlatko Pejaković",
      "Mate Bulić",
    ],
    tocno: 1,
    objasnjenje:
      "Krunoslav Kićo Slabinac bio je poznat kao Slavonski trubadur. Ostavio je velik trag u hrvatskoj zabavnoj i tamburaškoj glazbi.",
  },
  {
    pitanje:
      "Kako se naziva tradicionalna narodna pjesma karakteristična za Slavoniju, često šaljivog i dosjetljivog sadržaja?",
    odgovori: ["Bećarac", "Popevka", "Balada", "Koračnica"],
    tocno: 0,
    objasnjenje:
      "Bećarac je tradicionalni oblik narodnog pjevanja iz Slavonije, Baranje i Srijema. Često se temelji na duhovitim, šaljivim i dosjetljivim stihovima.",
  },
  {
    pitanje:
      "Koji je poznati hrvatski skladatelj i tamburaš bio jedan od začetnika organiziranog tamburaškog muziciranja u Osijeku?",
    odgovori: [
      "Siniša Leopold",
      "Pajo Kolarić",
      "Julije Njikoš",
      "Šima Jovanovac",
    ],
    tocno: 1,
    objasnjenje:
      "Pajo Kolarić bio je hrvatski skladatelj, tamburaš i glazbeni pedagog. Smatra se jednim od najvažnijih začetnika organiziranog tamburaškog muziciranja u Osijeku.",
  },
  {
    pitanje:
      "Koji je hrvatski festival posebno poznat po tamburaškoj glazbi i pjesmama iz Slavonije?",
    odgovori: [
      "Zlatne žice Slavonije",
      "Krapinski festival",
      "Vinkovačke jeseni",
      "Đakovački vezovi",
    ],
    tocno: 0,
    objasnjenje:
      "Zlatne žice Slavonije glazbena su manifestacija u Požegi posvećena tamburaškoj glazbi i pjesmama koje njeguju slavonsku glazbenu tradiciju.",
  },
  {
    pitanje:
      "Koji se instrument nalazi u središtu tradicionalnog tamburaškog sastava?",
    odgovori: ["Violina", "Tambura", "Klarinet", "Mandolina"],
    tocno: 1,
    objasnjenje:
      "Tambura je žičani trzalački instrument i temelj tamburaškog sastava. Postoji više vrsta tambura različitih veličina i tonskih registara.",
  },
  {
    pitanje:
      "Koja je hrvatska tradicijska glazbena baština upisana na UNESCO-ov popis nematerijalne kulturne baštine?",
    odgovori: [
      "Međimurska popevka",
      "Slavonska polka",
      "Zagorski drmeš",
      "Baranjska koračnica",
    ],
    tocno: 0,
    objasnjenje:
      "Međimurska popevka tradicionalni je oblik narodnog pjevanja iz Međimurja. Upisana je 2018. godine na UNESCO-ov Reprezentativni popis nematerijalne kulturne baštine čovječanstva.",
  },
  {
    pitanje:
      "Kako se naziva tradicionalni plesni oblik koji se izvodi u kolu, uz pratnju narodne glazbe?",
    odgovori: ["Valcer", "Tango", "Narodno kolo", "Poloneza"],
    tocno: 2,
    objasnjenje:
      "Narodno kolo jedan je od najraširenijih oblika tradicijskog plesa. Plesači se najčešće povezuju u krug ili polukrug, a ples prati narodna glazba.",
  },
  {
    pitanje: "U kojem se gradu održava poznata manifestacija Šokačko sijelo?",
    odgovori: ["Osijek", "Županja", "Vinkovci", "Đakovo"],
    tocno: 1,
    objasnjenje:
      "Šokačko sijelo održava se u Županji. Manifestacija njeguje šokačku i slavonsku tradiciju kroz pjesmu, ples, narodne nošnje i običaje.",
  },
  {
    pitanje:
      "Koji instrument proizvodi zvuk pomoću mijeha, a često se koristi u narodnoj glazbi?",
    odgovori: ["Harmonika", "Bisernica", "Berda", "Cimbal"],
    tocno: 0,
    objasnjenje:
      "Harmonika proizvodi zvuk strujanjem zraka kroz jezičce, a zrak se pokreće širenjem i skupljanjem mijeha. Često se koristi u narodnoj i zabavnoj glazbi.",
  },
  {
    pitanje: "Koji je tamburaški instrument poznat i pod nazivom prim?",
    odgovori: ["Brač", "Bisernica", "Bugarija", "Berda"],
    tocno: 1,
    objasnjenje:
      "Bisernica, poznata i kao prim, najmanja je tambura u uobičajenom tamburaškom sastavu i najčešće izvodi vodeću melodiju.",
  },
  {
    pitanje:
      "Gdje je tamburaški sastav Slavonske lole 1981. godine počeo nastupati pod današnjim imenom?",
    odgovori: ["Vinkovci", "Osijek", "Velika Kopanica", "Đakovo"],
    tocno: 2,
    objasnjenje:
      "Slavonske lole povezane su s Velikom Kopanicom, gdje su 1981. godine počele nastupati pod današnjim imenom.",
  },
  {
    pitanje:
      "Koji je tamburaški sastav među prvima uspješno uveo bubnjeve u tamburašku glazbu?",
    odgovori: [
      "Gazde",
      "Slavonske lole",
      "Zlatni dukati",
      "Najbolji hrvatski tamburaši",
    ],
    tocno: 0,
    objasnjenje:
      "Gazde su poznate po modernijem pristupu tamburaškoj glazbi i spajanju tradicionalnog tamburaškog zvuka s elementima drugih glazbenih stilova.",
  },
  {
    pitanje:
      "Tko je jedan od autora prvog udžbenika za tambure, objavljenog 1992. godine, i autor knjige „Tambura u Hrvata”?",
    odgovori: [
      "Siniša Leopold",
      "Pajo Kolarić",
      "Julije Njikoš",
      "Šima Jovanovac",
    ],
    tocno: 0,
    objasnjenje:
      "Siniša Leopold dirigent je, skladatelj, aranžer i glazbeni pedagog. Dugogodišnjim radom s Tamburaškim orkestrom HRT-a te svojim stručnim i pedagoškim djelovanjem dao je velik doprinos hrvatskom tamburaštvu.",
  },
];

function Kviz() {
  const [trenutnoPitanje, setTrenutnoPitanje] = useState(0);
  const [odgovoriKorisnika, setOdgovoriKorisnika] = useState([]);
  const [zavrseno, setZavrseno] = useState(false);
  const [animacijaPitanja, setAnimacijaPitanja] = useState(0);

  const pitanje = pitanja[trenutnoPitanje];
  const odgovor = odgovoriKorisnika[trenutnoPitanje] ?? null;

  const bodovi = odgovoriKorisnika.reduce((ukupno, odabir, index) => {
    return ukupno + (odabir === pitanja[index].tocno ? 1 : 0);
  }, 0);

  const odaberiOdgovor = (index) => {
    const noviOdgovori = [...odgovoriKorisnika];
    noviOdgovori[trenutnoPitanje] = index;
    setOdgovoriKorisnika(noviOdgovori);
  };

  const sljedecePitanje = () => {
    if (odgovor === null) return;

    if (trenutnoPitanje === pitanja.length - 1) {
      setZavrseno(true);
    } else {
      setTrenutnoPitanje((prethodni) => prethodni + 1);
      setAnimacijaPitanja((prethodni) => prethodni + 1);
    }
  };

  const prethodnoPitanje = () => {
    if (trenutnoPitanje > 0) {
      setTrenutnoPitanje((prethodni) => prethodni - 1);
      setAnimacijaPitanja((prethodni) => prethodni + 1);
    }
  };

  const ponoviKviz = () => {
    setTrenutnoPitanje(0);
    setOdgovoriKorisnika([]);
    setZavrseno(false);
    setAnimacijaPitanja((prethodni) => prethodni + 1);
  };

  const postotak = Math.round((bodovi / pitanja.length) * 100);

  const porukaRezultata = () => {
    if (bodovi === pitanja.length) {
      return "Savršeno! Pravi si poznavatelj narodne i tradicionalne glazbe.";
    }

    if (bodovi >= 12) {
      return "Izvanredno! Odlično poznaješ hrvatsku glazbenu tradiciju.";
    }

    if (bodovi >= 9) {
      return "Odlično! Dobro poznaješ domaću glazbenu baštinu.";
    }

    if (bodovi >= 6) {
      return "Dobar rezultat! Imaš lijepo znanje o našoj tradicijskoj glazbi.";
    }

    return "Vrijeme je za još malo glazbenog istraživanja. Pokušaj ponovno!";
  };

  return (
    <>
      <Helmet>
        <title>Domagoj Rojko | Glazbeni kviz</title>
        <meta
          name="description"
          content="Provjerite svoje znanje o hrvatskoj glazbi, tamburici, glazbenim instrumentima, izvođačima i narodnoj tradiciji kroz zanimljiv glazbeni kviz."
        />
      </Helmet>

      <div className="kviz-stranica">
        <section className="kviz-sadrzaj">
          <div className="kviz-kartica">
            {!zavrseno ? (
              <div
                className="kviz-pitanje-sadrzaj"
                key={animacijaPitanja}
              >
                <div className="kviz-info">
                  <span>
                    PITANJE {trenutnoPitanje + 1} / {pitanja.length}
                  </span>
                  <span className="kviz-bodovi">Bodovi: {bodovi}</span>
                </div>

                <div className="kviz-napredak">
                  <div
                    className="kviz-napredak-popuna"
                    style={{
                      width: `${
                        ((trenutnoPitanje + 1) / pitanja.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <h2>{pitanje.pitanje}</h2>

                <div className="kviz-odgovori">
                  {pitanje.odgovori.map((opcija, index) => {
                    let klasa = "";

                    if (odgovor !== null && index === pitanje.tocno) {
                      klasa = "tocan";
                    } else if (odgovor === index) {
                      klasa = "netocan";
                    }

                    return (
                      <button
                        type="button"
                        key={index}
                        className={`kviz-odgovor ${klasa}`}
                        onClick={() => odaberiOdgovor(index)}
                      >
                        <span className="kviz-slovo">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {opcija}
                      </button>
                    );
                  })}
                </div>

                {odgovor !== null && (
                  <div className="kviz-povratna">
                    <strong>
                      {odgovor === pitanje.tocno
                        ? "Točan odgovor!"
                        : "Ovaj put nije točno."}
                    </strong>
                    <p>{pitanje.objasnjenje}</p>
                  </div>
                )}

                <div className="kviz-navigacija">
                  <button
                    type="button"
                    className="kviz-gumb kviz-gumb-natrag"
                    onClick={prethodnoPitanje}
                    disabled={trenutnoPitanje === 0}
                  >
                    ← Prethodno
                  </button>

                  <button
                    type="button"
                    className="kviz-gumb"
                    onClick={sljedecePitanje}
                    disabled={odgovor === null}
                  >
                    {trenutnoPitanje === pitanja.length - 1
                      ? "Rezultat →"
                      : "Sljedeće →"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="kviz-rezultat" key="rezultat">
                <p className="nadnaslov">TVOJ REZULTAT</p>

                <div className="kviz-rezultat-broj">
                  {bodovi}
                  <span> / {pitanja.length}</span>
                </div>

                <h2>{porukaRezultata()}</h2>

                <p>
                  Točno si odgovorio/la na {bodovi} od {pitanja.length} pitanja.
                  Uspješnost: {postotak}%.
                </p>

                <button
                  type="button"
                  className="kviz-gumb"
                  onClick={ponoviKviz}
                >
                  Igraj ponovno
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default Kviz;
