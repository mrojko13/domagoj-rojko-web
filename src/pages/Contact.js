
import "../styles/contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Slanje obrasca povezujemo kasnije s WordPressom.
  };

  return (
    <>
      <header className="emisije-uvod">
        <div className="container">
          <p className="nadnaslov">JAVITE SE</p>
          <h1>Kontakt</h1>
          <p>
            Za poslovne suradnje, upite i prijedloge
            možete me kontaktirati putem ove stranice.
          </p>
        </div>
      </header>

      <section className="kontakt-sadrzaj">
        <div className="container">
          <div className="kontakt-kartica">
            <div className="kontakt-uvod-tekst">
              <h2>Pošaljite poruku</h2>
              <p>
                Imate pitanje, prijedlog ili ideju za suradnju?
                Ispunite obrazac i javite mi se.
              </p>
            </div>

            <form id="kontaktForma" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="ime" className="form-label">
                  Ime i prezime
                </label>
                <input
                  type="text"
                  id="ime"
                  name="ime"
                  className="form-control"
                  placeholder="Vaše ime i prezime"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  E-mail adresa
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="vas@email.com"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="poruka" className="form-label">
                  Poruka
                </label>
                <textarea
                  id="poruka"
                  name="poruka"
                  className="form-control"
                  rows="6"
                  placeholder="Napišite svoju poruku..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="kontakt-gumb">
                POŠALJI PORUKU
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
