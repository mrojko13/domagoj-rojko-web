
import { useState } from "react";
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

  // Prilagodba tako da tjedan počinje ponedjeljkom
  const pomak = prviDan === 0 ? 6 : prviDan - 1;

  const danas = new Date();

  const promijeniMjesec = (pomak) => {
    setTrenutniDatum(
      new Date(godina, mjesec + pomak, 1)
    );
  };

  const vratiNaDanas = () => {
    setTrenutniDatum(new Date());
  };

  return (
    <main className="dogadjanja-stranica">

      {/* UVOD */}

      <header className="dogadjanja-uvod">
        <div className="container">
          <p className="nadnaslov">SUSRETI I NASTUPI</p>

          <h1>Gdje se vidimo?</h1>

          <p className="dogadjanja-opis">
            Glazba nas povezuje na različitim mjestima i u
            različitim prilikama. Ovdje možete pronaći
            najave nadolazećih događanja, gostovanja
            i posebnih projekata.
          </p>
        </div>
      </header>


      {/* NADOLAZEĆA DOGAĐANJA */}

      <section className="dogadjanja-nadolazeca">
        <div className="container">

          <div className="dogadjanja-sekcija-naslov">
            <div>
              <p className="nadnaslov">KALENDAR NASTUPA</p>
              <h2>Nadolazeća događanja</h2>
            </div>

            <span className="dogadjanja-broj">
              01 / DOGAĐANJA
            </span>
          </div>

          <div className="dogadjanja-prazno">
            <div className="dogadjanja-prazno-ikona">
              <span>♪</span>
            </div>

            <div>
              <h3>Trenutačno nema najavljenih događanja</h3>

              <p>
                Novi nastupi, gostovanja i susreti bit će
                objavljeni na ovom mjestu.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* IZDVOJENO IZ RADA */}

      <section className="dogadjanja-izdvojeno">
        <div className="container">

          <div className="dogadjanja-sekcija-naslov">
            <div>
              <p className="nadnaslov">GLAZBA, LJUDI I PRIČE</p>
              <h2>Izdvojeno iz mog rada</h2>
            </div>

            <span className="dogadjanja-broj">
              02 / IZDVOJENO
            </span>
          </div>

          <div className="dogadjanja-izdvojeno-grid">

            <article className="dogadjanja-izdvojena-kartica">
              <div className="dogadjanja-kartica-broj">01</div>

              <div className="dogadjanja-kartica-ikona">
                <i className="bi bi-mic"></i>
              </div>

              <div>
                <h3>Gostovanja</h3>
                <p>
                  Medijski nastupi, razgovori i susreti
                  s ljudima iz svijeta glazbe.
                </p>
              </div>
            </article>

            <article className="dogadjanja-izdvojena-kartica">
              <div className="dogadjanja-kartica-broj">02</div>

              <div className="dogadjanja-kartica-ikona">
                <i className="bi bi-music-note-beamed"></i>
              </div>

              <div>
                <h3>Projekti i suradnje</h3>
                <p>
                  Glazbeni projekti, suradnje i inicijative
                  koje povezuju ljude i glazbu.
                </p>
              </div>
            </article>

          </div>

        </div>
      </section>


      {/* KALENDAR */}

      <section className="dogadjanja-kalendar">
        <div className="container">

          <div className="dogadjanja-sekcija-naslov">
            <div>
              <p className="nadnaslov">PREGLED TERMINA</p>
              <h2>Kalendar događanja</h2>
            </div>

            <span className="dogadjanja-broj">
              03 / KALENDAR
            </span>
          </div>

          <div className="kalendar-okvir">

            <div className="kalendar-zaglavlje">

              <div>
                <p className="kalendar-nadnaslov">
                  ODABRANI MJESEC
                </p>

                <h3>
                  {mjeseci[mjesec]}{" "}
                  <span>{godina}</span>
                </h3>
              </div>

              <div className="kalendar-kontrole">
                <button
                  type="button"
                  onClick={() => promijeniMjesec(-1)}
                  aria-label="Prethodni mjesec"
                >
                  &#8592;
                </button>

                <button
                  type="button"
                  onClick={vratiNaDanas}
                  className="kalendar-danas"
                >
                  Danas
                </button>

                <button
                  type="button"
                  onClick={() => promijeniMjesec(1)}
                  aria-label="Sljedeći mjesec"
                >
                  &#8594;
                </button>
              </div>

            </div>

            <div className="kalendar-mreza">

              {["PON", "UTO", "SRI", "ČET", "PET", "SUB", "NED"].map(
                (dan) => (
                  <div className="kalendar-dan-naziv" key={dan}>
                    {dan}
                  </div>
                )
              )}

              {Array.from({ length: pomak }).map((_, index) => (
                <div
                  className="kalendar-datum kalendar-prazan-datum"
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
                    className={`kalendar-datum ${
                      jeDanas ? "kalendar-danasnji" : ""
                    }`}
                    key={dan}
                  >
                    <span>{dan}</span>
                    {jeDanas && (
                      <small>Danas</small>
                    )}
                  </div>
                );
              })}

            </div>

            <div className="kalendar-dno">
              <span className="kalendar-legenda"></span>
              <p>
                Novi termini bit će označeni u kalendaru
                nakon objave događanja.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Dogadjanja;
