
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/glazbena-ordinacija.css";

function GlazbenaOrdinacija() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elementi = document.querySelectorAll(".ordinacija-animacija");

    if (!elementi.length) return;

    elementi.forEach((element) => {
      element.classList.add("animacija-priprema");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animacija-vidljiva");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elementi.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>Domagoj Rojko | Glazbena ordinacija</title>
        <meta
          name="description"
          content="Glazbena ordinacija s Domagojem Rojkom donosi glazbu, razgovore, zanimljive goste i teme iz svijeta domaće glazbene scene."
        />
      </Helmet>

      {/* UVOD EMISIJE */}
      <header className="glazbena-ordinacija-uvod">
        <div className="container ordinacija-animacija">
          <p className="nadnaslov">Z1 TELEVIZIJA</p>

          <h1>Glazbena Ordinacija</h1>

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

      {/* GLEDANJE UŽIVO */}
      <section className="ordinacija-livestream">
        <div className="container">
          <div className="ordinacija-kartica ordinacija-animacija">
            <div className="ordinacija-kartica-sadrzaj">
              <p className="ordinacija-kartica-nadnaslov">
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
                POGLEDAJTE UŽIVO
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>

          <div className="ordinacija-povratak ordinacija-animacija">
            <Link to="/emisije">
              <i className="bi bi-arrow-left"></i>
              SVE EMISIJE
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default GlazbenaOrdinacija;
