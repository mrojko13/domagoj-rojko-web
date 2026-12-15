
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/glazbena-ordinacija.css";

function GlazbenaOrdinacija() {
  return (
    <>
    <Helmet>
        <title>Domagoj Rojko | Glazbena ordinacija</title>
        <meta
          name="description"
          content="Glazbena ordinacija s Domagojem Rojkom donosi glazbu, razgovore, zanimljive goste i teme iz svijeta domaće glazbene scene."
        />
      </Helmet>
      <header className="glazbena-ordinacija-uvod">
        <div className="container">
          <p className="nadnaslov">Z1 TELEVIZIJA</p>

          <h1>Glazbena ordinacija</h1>

          <p className="glazbena-ordinacija-opis">
            Glazbeno-zabavna emisija koja svake subote
            donosi glazbu, razgovore i zanimljive goste.
          </p>

          <div className="ordinacija-termin">
            <i className="bi bi-calendar-event"></i>
            <span>Subota</span>
            <span className="ordinacija-termin-razdjelnik">|</span>
            <span>20:00 – 22:00</span>
          </div>
        </div>
      </header>

      <section className="ordinacija-livestream">
        <div className="container">
          <div className="ordinacija-kartica">
            <div className="ordinacija-kartica-sadrzaj">
              <p className="ordinacija-kartica-nadnaslov">
                <span></span>
                Z1 TELEVIZIJA · UŽIVO
              </p>

              <h2>Pratite emisiju uživo</h2>

              <p className="ordinacija-kartica-opis">
                Uključite se u program Z1 televizije i
                uživajte u glazbi, razgovorima i zanimljivim gostima.
              </p>

              <a
                href="https://www.z1tv.hr/hr/livestream/"
                target="_blank"
                rel="noopener noreferrer"
                className="ordinacija-gumb"
              >
                <i className="bi bi-play-circle"></i>
                Gledaj uživo
              </a>
            </div>
          </div>

          <div className="ordinacija-povratak">
            <Link to="/emisije">
              <i className="bi bi-arrow-left"></i>
              {" "}Sve emisije
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default GlazbenaOrdinacija;
