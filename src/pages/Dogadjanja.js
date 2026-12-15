
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import "../styles/dogadjanja.css";

function Dogadjanja() {
  const [trenutniDatum, setTrenutniDatum] = useState(new Date());

  const mjeseci = [
    "Siječanj", "Veljača", "Ožujak", "Travanj",
    "Svibanj", "Lipanj", "Srpanj", "Kolovoz",
    "Rujan", "Listopad", "Studeni", "Prosinac"
  ];

  const godina = trenutniDatum.getFullYear();
  const mjesec = trenutniDatum.getMonth();

  const prviDan = new Date(godina, mjesec, 1).getDay();
  const brojDana = new Date(godina, mjesec + 1, 0).getDate();
  const pomak = prviDan === 0 ? 6 : prviDan - 1;

  const danas = new Date();

  const promijeniMjesec = (vrijednost) => {
    setTrenutniDatum(new Date(godina, mjesec + vrijednost, 1));
  };

  const vratiNaDanas = () => {
    setTrenutniDatum(new Date());
  };

  return (
    <main className="dogadjanja-stranica">
      <Helmet>
  <title>Domagoj Rojko | Događanja i nastupi</title>
  <meta
    name="description"
    content="Pratite nastupe, susrete, gostovanja i glazbena događanja Domagoja Rojka. Otkrijte nadolazeće aktivnosti i mjesta glazbenih susreta."
  />
</Helmet>

      {/* UVOD */}

      <section className="dogadjanja-hero">
        <div className="dogadjanja-hero-svjetlo"></div>

        <div className="container dogadjanja-hero-sadrzaj">
          <div className="dogadjanja-hero-tekst">

            <span className="dogadjanja-nadnaslov">
              GLAZBA NAS POVEZUJE
            </span>

            <h1>
              Gdje se <span>vidimo?</span>
            </h1>

            <p className="dogadjanja-hero-opis">
              Nastupi, susreti i događanja koja glazbu
              pretvaraju u zajedničko iskustvo.
            </p>

          </div>
        </div>
      </section>


      {/* NADOLAZEĆA DOGAĐANJA */}

      <section className="dogadjanja-nadolazeca" id="nadolazeca">
        <div className="container">

          <div className="dogadjanja-naslov-red">
            <div>
              <span className="dogadjanja-nadnaslov">
                NAJAVE I SUSRETI
              </span>

              <h2>
                Nadolazeća <span>događanja</span>
              </h2>
            </div>
          </div>

          <div className="dogadjanja-prazno">

            <div className="dogadjanja-prazno-lijevo">
              <span className="dogadjanja-prazno-oznaka">
                TRENUTAČNO
              </span>

              <span className="dogadjanja-prazno-ikona">♪</span>
            </div>

            <div className="dogadjanja-prazno-tekst">
              <h3>Još nema novih najava.</h3>

              <p>
                Trenutačno nema zakazanih događanja.
                Čim budu poznati novi termini, ovdje ćete
                pronaći sve informacije.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* REZERVACIJE */}

      <section className="dogadjanja-rezervacije">
        <div className="container">

          <div className="dogadjanja-rezervacije-okvir">

            <div className="dogadjanja-rezervacije-tekst">

              <span className="dogadjanja-nadnaslov">
                OSIGURAJTE SVOJE MJESTO
              </span>

              <h2>
                Rezervirajte svoje
                <span> mjesto</span>
              </h2>

              <p>
                Za buduća događanja pripremamo jednostavan
                sustav besplatnih online rezervacija.
                Odaberite događanje, rezervirajte svoje mjesto
                i primite potvrdu na e-mail.
              </p>

              <div className="dogadjanja-rezervacije-pogodnosti">

                <div>
                  <span>✓</span>
                  <p>Jednostavna rezervacija</p>
                </div>

                <div>
                  <span>✓</span>
                  <p>Bez naknade</p>
                </div>

                <div>
                  <span>✓</span>
                  <p>Automatska potvrda</p>
                </div>

              </div>

              <span className="dogadjanja-rezervacije-napomena">
                REZERVACIJE ĆE BITI DOSTUPNE UZ OBJAVU DOGAĐANJA
              </span>

            </div>
          </div>
        </div>
      </section>


      {/* KALENDAR */}

      <section className="dogadjanja-kalendar">
        <div className="container">

          <div className="dogadjanja-naslov-red">
            <div>
              <span className="dogadjanja-nadnaslov">
                PREGLED TERMINA
              </span>

              <h2>
                Kalendar <span>događanja</span>
              </h2>
            </div>
          </div>

          <div className="dogadjanja-kalendar-okvir">

            <div className="dogadjanja-kalendar-lijevo">

              <h3>{mjeseci[mjesec]}</h3>
              <p>{godina}</p>

              <div className="dogadjanja-kalendar-kontrole">

                <button
                  type="button"
                  onClick={() => promijeniMjesec(-1)}
                  aria-label="Prethodni mjesec"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={vratiNaDanas}
                >
                  Danas
                </button>

                <button
                  type="button"
                  onClick={() => promijeniMjesec(1)}
                  aria-label="Sljedeći mjesec"
                >
                  →
                </button>

              </div>
            </div>

            <div className="dogadjanja-kalendar-desno">

              <div className="dogadjanja-kalendar-mreza">

                {["PON", "UTO", "SRI", "ČET", "PET", "SUB", "NED"].map(
                  (dan) => (
                    <div className="dogadjanja-kalendar-dan" key={dan}>
                      {dan}
                    </div>
                  )
                )}

                {Array.from({ length: pomak }).map((_, index) => (
                  <div
                    className="dogadjanja-kalendar-datum prazno"
                    key={`prazan-${index}`}
                  ></div>
                ))}

                {Array.from({ length: brojDana }).map((_, index) => {
                  const dan = index + 1;

                  const jeDanas =
                    dan === danas.getDate() &&
                    mjesec === danas.getMonth() &&
                    godina === danas.getFullYear();

                  return (
                    <div
                      className={`dogadjanja-kalendar-datum ${
                        jeDanas ? "danas" : ""
                      }`}
                      key={dan}
                    >
                      <span>{dan}</span>
                    </div>
                  );
                })}

              </div>

              <div className="dogadjanja-kalendar-legenda">
                <span></span>

                <p>
                  Novi termini bit će označeni nakon objave događanja.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Dogadjanja;
