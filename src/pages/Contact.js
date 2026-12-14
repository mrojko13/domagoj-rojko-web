
import "../styles/contact.css";

const valovi = [
  18, 30, 45, 25, 55, 75, 38, 90, 58, 35,
  68, 100, 52, 80, 42, 65, 95, 48, 28, 72,
  42, 88, 55, 32, 68, 45, 25, 58, 38, 20
];

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Slanje obrasca povezujemo naknadno.
  };

  return (
    <>
      <header className="kontakt-uvod">
        <div className="container">

          <p className="kontakt-nadnaslov">KONTAKT</p>

          <div className="kontakt-hero">

            <div className="kontakt-hero-tekst">
              <h1>
                Svaka dobra glazbena priča
                <span>počinje razgovorom.</span>
              </h1>

              <p className="kontakt-uvod-opis">
                Imate pjesmu koju biste voljeli čuti u nekoj od mojih
                emisija? Želite predložiti izvođača ili podijeliti
                svoje mišljenje? Slobodno mi pišite!
              </p>
            </div>

            <div
              className="kontakt-val-pozadina"
              aria-hidden="true"
            >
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
                GLAZBA NAS POVEZUJE
              </div>
            </div>

          </div>

          <div className="kontakt-dodatni-tekst">

            <p>
              Posebno me vesele{" "}
              <strong>nova glazbena poznanstva.</strong>{" "}
              Ako ste član benda ili se bavite glazbom, volio bih
              čuti vašu priču, upoznati vaš rad i možda vas
              <strong> ugostiti u nekoj od svojih emisija.</strong>{" "}
              Uvijek je lijepo otkriti nove ljude i glazbene priče.
            </p>

            <p>
              Otvoren sam i za{" "}
              <strong>nove poslovne suradnje, partnerstva i sponzorstva.</strong>{" "}
              Imate zanimljivu ideju ili prijedlog?
              Rado ćemo razgovarati i vidjeti što možemo
              <strong> zajedno ostvariti.</strong>
            </p>

          </div>

        </div>
      </header>

      <section className="kontakt-sekcija">
        <div className="container">

          <div className="kontakt-forma-kartica">

            <p className="kontakt-forma-nadnaslov">
              VAŠA PORUKA
            </p>

            <h2>Pošaljite upit</h2>

            <p className="kontakt-forma-opis">
              Imate pitanje, glazbenu želju ili ideju za suradnju?
              Ispunite obrazac i pošaljite mi svoju poruku.
              <span> Rado ću vam odgovoriti!</span>
            </p>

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
                POŠALJITE UPIT <span>→</span>
              </button>

            </form>
          </div>

          <div className="kontakt-logo-okvir">
            <img
              src="https://front6.edukacija.online/backend/wp-content/uploads/2026/12/logo.png"
              alt="Domagoj Rojko"
              className="kontakt-logo"
            />
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;
