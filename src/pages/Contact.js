
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import "../styles/contact.css";

const valovi = [
  18, 30, 45, 25, 55, 75, 38, 90, 58, 35,
  68, 100, 52, 80, 42, 65, 95, 48, 28, 72,
  42, 88, 55, 32, 68, 45, 25, 58, 38, 20
];

function Contact() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash !== "#kontakt-obrazac") return;

    const obrazac = document.getElementById("kontakt-obrazac");

    if (!obrazac) return;

    const pozicija =
      obrazac.getBoundingClientRect().top + window.scrollY - 110;

    window.scrollTo({
      top: pozicija,
      left: 0,
      behavior: "instant",
    });
  }, [location.hash]);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Slanje obrasca povezujemo naknadno.
  };

  return (
    <main className="kontakt-stranica">

      {/* UVOD */}
      <section className="kontakt-glavna">
        <div className="container">

          <div className="kontakt-hero">

            <div className="kontakt-hero-tekst">
              <h1>
                Dobra priča
                <span>počinje razgovorom</span>
              </h1>

              <p className="kontakt-uvod-opis">
                Imate pjesmu koju biste voljeli čuti u nekoj od mojih
                emisija? Želite predložiti izvođača, podijeliti svoje
                mišljenje ili jednostavno razgovarati o glazbi?
              </p>
            </div>

            <div className="kontakt-val-pozadina" aria-hidden="true">
              <div className="kontakt-val">
                {valovi.map((visina, index) => (
                  <span
                    key={index}
                    style={{
                      "--visina": `${visina}%`,
                      "--kasnjenje": `${index * 0.045}s`
                    }}
                  />
                ))}
              </div>

              <div className="kontakt-val-tekst">
                <span>GLAZBA</span>
                <span>NAS POVEZUJE</span>
              </div>

              <div className="kontakt-val-detalj">♪</div>
            </div>

          </div>

          {/* POZIV NA SURADNJU */}
          <div className="kontakt-poziv">
            <div className="kontakt-poziv-sadrzaj">

              <h2>Slobodno mi pišite!</h2>

              <p>
                Ako ste član benda, glazbenik ili izvođač, volio bih
                upoznati vaš rad i čuti vašu priču. Možda upravo vaša
                priča pronađe svoje mjesto u nekoj od mojih emisija.
                Otvoren sam i za nove poslovne suradnje,
                partnerstva i sponzorstva.
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* KONTAKT OBRAZAC */}
      <section className="kontakt-sekcija">
        <div className="container">

          <div className="kontakt-forma-uvod">
            <span>VAŠA PORUKA</span>

            <h2>
              O glazbi, ljudima<span> i dobrim pričama</span>
            </h2>

            <p>
              Ispunite obrazac i javite mi se.
            </p>
          </div>

          <div className="kontakt-forma-kartica" id="kontakt-obrazac">
            <form onSubmit={handleSubmit}>

              <div className="kontakt-polje">
                <label htmlFor="ime">Ime i prezime</label>
                <input
                  type="text"
                  id="ime"
                  name="ime"
                  placeholder="Vaše ime i prezime"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="kontakt-polje">
                <label htmlFor="email">E-mail adresa</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Vaša e-mail adresa"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="kontakt-polje">
                <label htmlFor="predmet">Predmet</label>
                <input
                  type="text"
                  id="predmet"
                  name="predmet"
                  placeholder="O čemu želite pisati?"
                  required
                />
              </div>

              <div className="kontakt-polje">
                <label htmlFor="poruka">Vaša poruka</label>
                <textarea
                  id="poruka"
                  name="poruka"
                  rows="5"
                  placeholder="Napišite svoju poruku..."
                  required
                />
              </div>

              <button type="submit" className="kontakt-gumb">
                POŠALJITE UPIT
                <span>→</span>
              </button>

            </form>
          </div>

          {/* SMS KONTAKT */}
          <div className="kontakt-sms">

            <div className="kontakt-sms-ikona" aria-hidden="true">
              <span>✉</span>
            </div>

            <div className="kontakt-sms-tekst">
              <h3>Radije šaljete SMS?</h3>

              <p>
                Pošaljite mi kratku poruku.
              </p>

              <a
                href="sms:+385995001593"
                className="kontakt-sms-broj"
              >
                +385 99 500 1593
              </a>
            </div>

          </div>

          {/* SAMOSTALNI LOGOTIP */}
          <div className="kontakt-logo-okvir">
            <img
              src="https://front6.edukacija.online/backend/wp-content/uploads/2026/12/logo.png"
              alt="Domagoj Rojko"
              className="kontakt-logo"
            />
          </div>

        </div>
      </section>

    </main>
  );
}

export default Contact;
