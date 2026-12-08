
import { Link } from "react-router-dom";
import Timeline from "../components/Timeline";

import "../styles/about.css";

const ABOUT_SLIKA =
  "https://front6.edukacija.online/backend/wp-content/uploads/2026/12/domagoj-naslovna2.png";

function About() {
  return (
    <>
      {/* UVODNA SEKCIJA */}

      <header className="o-meni-naslov">
        <div className="o-meni-hero">
          <div className="o-meni-tekst">
            <p className="nadnaslov">MOJ PROFESIONALNI PUT</p>

            <h1>
              Domagoj <span>Rojko</span>
            </h1>

            <h2>Televizijski i radijski voditelj</h2>

            <p className="o-meni-uvod">
              Tradicionalna, narodna i zabavna glazba dio su
              mog profesionalnog svijeta. Kroz televizijske
              i radijske emisije predstavljam izvođače,
              glazbene priče i ljude koji svojim radom
              čuvaju bogatstvo naše glazbene tradicije.
            </p>

            <Link to="/emisije" className="o-meni-gumb">
              Upoznajte moje emisije
            </Link>
          </div>

          <div className="o-meni-fotografija">
            <img
              src={ABOUT_SLIKA}
              alt="Domagoj Rojko"
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* MOJA PRIČA */}

      <section className="moja-prica">
        <div className="container">
          <div className="moja-prica-sadrzaj">
            <div className="moja-prica-naslov">
              <p className="nadnaslov">IZA MIKROFONA I KAMERA</p>

              <h2>Moja priča</h2>

              <span className="naslovna-crta"></span>
            </div>

            <div className="moja-prica-tekst">
              <p>
                Glazba je središte mog profesionalnog rada.
                Kroz televizijske i radijske emisije
                predstavljam izvođače, glazbene priče i
                različite oblike tradicionalne, narodne i
                zabavne glazbe.
              </p>

              <p>
                Posebno mjesto u mom radu zauzimaju susreti
                s gostima, razgovori o glazbi i stvaranje
                sadržaja koji publici približava izvođače
                i pjesme koje povezuju generacije.
              </p>

              <p>
                Svaka emisija donosi novu priču, novo
                poznanstvo i priliku da zajedno sačuvamo
                i predstavimo bogatstvo naše glazbene
                tradicije.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VREMENSKA CRTA */}

      <Timeline />
    </>
  );
}

export default About;
