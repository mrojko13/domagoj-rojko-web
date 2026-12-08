
import { useState } from "react";
import "../styles/kviz.css";

const pitanja = [
  {
    pitanje: "Koja je tambura najmanja, ali ima najviši zvuk?",
    odgovori: ["Brač", "Bisernica", "Bugarija", "Berde"],
    tocno: 1,
    objasnjenje:
      "Bisernica, poznata i kao prim, najmanja je tambura i često vodi glavnu melodiju.",
  },
  {
    pitanje: "Koji je instrument u tamburaškom sastavu zadužen za akorde i ritmičku pratnju?",
    odgovori: ["Bisernica", "Brač", "Bugarija", "Berde"],
    tocno: 2,
    objasnjenje:
      "Bugarija, odnosno kontra, najčešće svira akorde i daje ritmičku potporu sastavu.",
  },
  {
    pitanje: "Kako se još naziva tambura koja se često svirala samostalno?",
    odgovori: ["Berde", "Samica", "Bugarija", "Čelo"],
    tocno: 1,
    objasnjenje:
      "Samica se naziva i dangubica, a njezin je naziv povezan sa solističkim sviranjem.",
  },
  {
    pitanje: "Koji je tamburaški instrument najveći i daje najdublje tonove?",
    odgovori: ["Brač", "Bisernica", "Berde", "Bugarija"],
    tocno: 2,
    objasnjenje:
      "Berde, poznate i kao begeš ili tamburaški bas, daju najdublju zvučnu osnovu orkestru.",
  },
  {
    pitanje: "U kojim je hrvatskim regijama bećarac posebno ukorijenjen?",
    odgovori: [
      "Istra i Dalmacija",
      "Slavonija, Baranja i Srijem",
      "Lika i Gorski kotar",
      "Međimurje i Zagorje",
    ],
    tocno: 1,
    objasnjenje:
      "Bećarac je tradicijski glazbeni oblik istočne Hrvatske, posebno Slavonije, Baranje i Srijema.",
  },
  {
    pitanje: "Po čemu je bećarac posebno prepoznatljiv?",
    odgovori: [
      "Po dugim instrumentalnim uvodima",
      "Po natpjevavanju i duhovitim deseteračkim stihovima",
      "Po pjevanju bez instrumenata",
      "Po isključivo ljubavnim baladama",
    ],
    tocno: 1,
    objasnjenje:
      "Bećarac je poznat po duhovitim, dosjetljivim deseteračkim stihovima i nadmetanju pjevača.",
  },
  {
    pitanje:
      "Koje je godine bećarac upisan na UNESCO-ov popis nematerijalne kulturne baštine čovječanstva?",
    odgovori: ["2001.", "2005.", "2011.", "2018."],
    tocno: 2,
    objasnjenje:
      "Bećarac je na UNESCO-ov popis upisan 2011. godine.",
  },
  {
    pitanje: "Tko je 1847. u Osijeku osnovao Prvi tamburaški zbor građana?",
    odgovori: [
      "Pajo Kolarić",
      "Ivan pl. Zajc",
      "Vatroslav Lisinski",
      "Josip Runjanin",
    ],
    tocno: 0,
    objasnjenje:
      "Pajo Kolarić bio je važna osoba u razvoju organiziranog tamburaškog muziciranja u Hrvatskoj.",
  },
  {
    pitanje: "Čime tamburaš najčešće trza žice tambure?",
    odgovori: ["Gudalom", "Trzalicom", "Prstima lijeve ruke", "Palicom"],
    tocno: 1,
    objasnjenje:
      "Tambura je žičani trzalački instrument, a žice se najčešće trzaju trzalicom.",
  },
  {
    pitanje:
      "Kako se zove tradicionalni ples u kojem plesači često oblikuju zatvoreni krug?",
    odgovori: ["Valcer", "Tango", "Kolo", "Polka"],
    tocno: 2,
    objasnjenje:
      "Kolo je tradicionalni skupni ples raširen u mnogim krajevima Hrvatske, uz različite lokalne inačice.",
  },
];

function Kviz() {
  const [trenutnoPitanje, setTrenutnoPitanje] = useState(0);
  const [odgovoriKorisnika, setOdgovoriKorisnika] = useState([]);
  const [zavrseno, setZavrseno] = useState(false);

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
    }
  };

  const prethodnoPitanje = () => {
    if (trenutnoPitanje > 0) {
      setTrenutnoPitanje((prethodni) => prethodni - 1);
    }
  };

  const ponoviKviz = () => {
    setTrenutnoPitanje(0);
    setOdgovoriKorisnika([]);
    setZavrseno(false);
  };

  const postotak = Math.round((bodovi / pitanja.length) * 100);

  const porukaRezultata = () => {
    if (bodovi === 10) {
      return "Savršeno! Pravi si poznavatelj tamburaške i narodne glazbe.";
    }
    if (bodovi >= 7) {
      return "Odlično! Dobro poznaješ tamburašku tradiciju.";
    }
    if (bodovi >= 4) {
      return "Dobar rezultat! Imaš lijepo glazbeno znanje.";
    }
    return "Vrijeme je za još malo glazbenog istraživanja. Pokušaj ponovno!";
  };

  return (
    <div className="kviz-stranica">
      <section className="kviz-uvod">
        <div className="container">
          <p className="nadnaslov">GLAZBENI IZAZOV</p>
          <h1>Koliko poznaješ narodnu glazbu i tamburu?</h1>
          <p>
            Od tamburaških instrumenata do bećarca i slavonske tradicije.
            Provjeri svoje znanje i otkrij koliko dobro poznaješ bogatstvo
            narodne glazbe.
          </p>
        </div>
      </section>

      <section className="kviz-sadrzaj">
        <div className="kviz-kartica">
          {!zavrseno ? (
            <>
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
            </>
          ) : (
            <div className="kviz-rezultat">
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
  );
}

export default Kviz;
