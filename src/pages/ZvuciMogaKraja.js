
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/zvuci-moga-kraja.css";

function ZvuciMogaKraja() {
  return (
    <>
    <Helmet>
  <title>Domagoj Rojko | Zvuci moga kraja</title>
  <meta
    name="description"
    content="Zvuci moga kraja na Radiju Banovina posvećeni su domaćoj glazbi, tamburici, narodnoj tradiciji i pjesmama koje čuvaju duh naših krajeva."
  />
</Helmet>
      {/* UVOD EMISIJE */}
      <header className="zvuci-moga-kraja-uvod">
        <div className="container">
          <p className="nadnaslov">RADIO BANOVINA</p>

          <h1>Zvuci moga kraja</h1>

          <p className="zvuci-moga-kraja-opis">
            Emisija posvećena glazbi, ljudima i običajima
            koji čuvaju zvukove našega kraja.
          </p>

          <div className="zvuci-kraja-termin">
            <i className="bi bi-calendar-event"></i>
            <span>Petak</span>
            <span>|</span>
            <span>20:00 – 23:00</span>
          </div>
        </div>
      </header>

      {/* SLUŠANJE UŽIVO */}
      <section className="zvuci-kraja-uzivo">
        <div className="container">
          <div className="zvuci-kraja-kartica">
            <p className="zvuci-kraja-nadnaslov">RADIO BANOVINA UŽIVO</p>

            <h2>Budite uz nas!</h2>

            <p>
              Uživajte u programu Radio Banovine i pratite
              glazbu koja povezuje ljude i krajeve.
            </p>

            <a
              href="https://www.radio-banovina.hr/uzivo/"
              target="_blank"
              rel="noopener noreferrer"
              className="zvuci-kraja-gumb"
            >
              <i className="bi bi-play-circle"></i>
              Slušaj uživo
            </a>
          </div>

          <div className="zvuci-kraja-povratak">
            <Link to="/emisije">
              <i className="bi bi-arrow-left"></i>
              Sve emisije
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ZvuciMogaKraja;
