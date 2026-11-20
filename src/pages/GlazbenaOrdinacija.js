
import { Link } from "react-router-dom";
import "../styles/glazbena-ordinacija.css";

function GlazbenaOrdinacija() {
  return (
    <>
      <header className="glazbena-ordinacija-uvod">
        <div className="container">
          <p className="nadnaslov">Z1 TELEVIZIJA</p>

          <h1>Glazbena ordinacija</h1>

          <p className="glazbena-ordinacija-opis">
            Glazbeno-zabavna emisija svake subote
            od 20:00 do 22:00.
          </p>
        </div>
      </header>

      <section className="ordinacija-livestream">
        <div className="container">
          <div className="ordinacija-kartica">
            <div>
              <h2>Pratite emisiju uživo</h2>

              <p>
                Glazba, razgovori i zanimljivi gosti.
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
              <i className="bi bi-arrow-left"></i> Sve emisije
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default GlazbenaOrdinacija;
