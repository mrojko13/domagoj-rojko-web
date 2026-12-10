
import "../styles/contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Slanje obrasca povezujemo naknadno.
  };

  return (
    <>
      <header className="kontakt-uvod">
        <div className="container">
          <p className="kontakt-nadnaslov">JAVITE SE</p>
          <h1>Kontakt</h1>
          <p>
            Imate pitanje, prijedlog ili ideju za suradnju?
            Bilo da je riječ o poslovnoj suradnji, glazbenom
            projektu ili želite podijeliti svoje mišljenje,
            slobodno mi se javite.
          </p>
        </div>
      </header>

      <section className="kontakt-sekcija">
        <div className="container">

          <div className="kontakt-forma-kartica">
            <h2>Pošaljite poruku</h2>

            <p className="kontakt-forma-opis">
              Ispunite obrazac i javite mi se.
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
                  placeholder="vas@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="kontakt-polje">
                <label htmlFor="predmet">Predmet poruke</label>
                <input
                  type="text"
                  id="predmet"
                  name="predmet"
                  placeholder="O čemu želite razgovarati?"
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
                ></textarea>
              </div>

              <button type="submit" className="kontakt-gumb">
                POŠALJI PORUKU <span>→</span>
              </button>
            </form>
          </div>

          {/* LOGO ISPOD KONTAKT FORME */}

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
