
import { useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/contact.css";

const WEB3FORMS_KEY = "a4546f97-3a71-4423-a39b-51e715677fed";

const valovi = [
  18, 30, 45, 25, 55, 75, 38, 90, 58, 35,
  68, 100, 52, 80, 42, 65, 95, 48, 28, 72,
  42, 88, 55, 32, 68, 45, 25, 58, 38, 20
];

function Contact() {
  const location = useLocation();

  const [slanje, setSlanje] = useState(false);
  const [status, setStatus] = useState({
    tip: "",
    poruka: ""
  });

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

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (slanje) return;

    setSlanje(true);
    setStatus({ tip: "", poruka: "" });

    const forma = event.currentTarget;
    const podaci = new FormData(forma);

    podaci.append("access_key", WEB3FORMS_KEY);
    podaci.append("from_name", "Kontakt obrazac – Domagoj Rojko");
    podaci.append("subject", `Kontakt upit: ${podaci.get("predmet")}`);
    podaci.append("email", podaci.get("email"));
    podaci.append("name", podaci.get("ime"));
    podaci.append("message", podaci.get("poruka"));

    try {
      const odgovor = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: podaci
      });

      const rezultat = await odgovor.json();

      if (odgovor.ok && rezultat.success) {
        forma.reset();

        setStatus({
          tip: "uspjeh",
          poruka: "Hvala na poruci! Vaš upit uspješno je poslan. Javit ću vam se u najkraćem mogućem roku."
        });
      } else {
        setStatus({
          tip: "greska",
          poruka: rezultat.message || "Poruka trenutačno nije poslana. Pokušajte ponovno."
        });
      }
    } catch (error) {
      setStatus({
        tip: "greska",
        poruka: "Došlo je do pogreške pri slanju. Provjerite internetsku vezu i pokušajte ponovno."
      });
    } finally {
      setSlanje(false);
    }
  };

  return (

      <main className="kontakt-stranica">

  <Helmet>
    <title>Domagoj Rojko | Kontakt</title>
    <meta
      name="description"
      content="Kontaktirajte Domagoja Rojka za poslovne upite, glazbene suradnje, gostovanja, prijedloge i pitanja. Javite se i započnimo razgovor."
    />
  </Helmet>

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
                Imate pjesmu koju biste voljeli čuti uživo? 
                Želite predložiti izvođača, podijeliti svoje
                mišljenje ili jednostavno razgovarati o glazbi?
              </p>

              <p className="kontakt-uvod-opis kontakt-suradnja-opis">
                Ako ste član benda, glazbenik ili izvođač, volio bih
                upoznati vaš rad. Možda upravo vaša
                priča pronađe mjesto u mojim emisijama.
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
                  disabled={slanje}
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
                  disabled={slanje}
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
                  disabled={slanje}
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
                  disabled={slanje}
                />
              </div>

              <button
                type="submit"
                className="kontakt-gumb"
                disabled={slanje}
              >
                {slanje ? "SLANJE U TIJEKU..." : "POŠALJITE UPIT"}
                {!slanje && <span>→</span>}
              </button>

              {status.poruka && (
                <p
                  className={`kontakt-status kontakt-status-${status.tip}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.poruka}
                </p>
              )}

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
