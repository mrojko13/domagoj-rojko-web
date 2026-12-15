
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/glazbeni-ringispil.css";

function GlazbeniRingispil() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elementi = document.querySelectorAll(".ringispil-animacija");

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
        <title>Domagoj Rojko | Glazbeni ringišpil</title>
        <meta
          name="description"
          content="Glazbeni ringišpil s Domagojem Rojkom spaja razgovore s gostima, glazbene videospotove, vijesti sa scene i zabavnu, narodnu i tamburašku glazbu."
        />
      </Helmet>

      {/* UVOD EMISIJE */}
      <header className="ringispil-uvod">
        <div className="container ringispil-animacija">
          <p className="nadnaslov">DMC TELEVIZIJA</p>

          <h1>Glazbeni Ringišpil</h1>

          <p className="ringispil-opis">
            Glazbeno-zabavna emisija koja spaja razgovore
            s gostima i glazbene spotove.
          </p>

          <div className="ringispil-termin">
            <i className="bi bi-calendar-event"></i>
            <span>Utorak</span>
            <span className="ringispil-termin-razdjelnik">|</span>
            <span>20:00 – 22:00</span>
          </div>
        </div>
      </header>

      {/* VIDEO ARHIVA */}
      <section className="ringispil-playlista">
        <div className="container">
          <div className="ringispil-arhiva-sadrzaj ringispil-animacija">
            <p className="nadnaslov">VIDEO ARHIVA</p>

            <h2>Epizode emisije</h2>

            <div className="ringispil-video">
              <iframe
                src="https://www.youtube.com/embed/videoseries?list=PLXMT98hWqx2nfMlxQgay_VX-DmS6VmEGl"
                title="Glazbeni ringišpil - YouTube playlista"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <p className="ringispil-arhiva-opis">
              Pogledajte epizode i prisjetite se glazbe,
              razgovora i zanimljivih gostiju Glazbenog Ringišpila.
            </p>
          </div>

          <div className="ringispil-povratak ringispil-animacija">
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

export default GlazbeniRingispil;
