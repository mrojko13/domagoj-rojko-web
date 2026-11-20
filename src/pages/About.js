
import Timeline from "../components/Timeline";

import "../styles/about.css";

function About() {
  return (
    <>
      {/* NASLOV STRANICE */}
      <header className="o-meni-naslov">
        <div className="container">
          <p className="nadnaslov">DOBRO DOŠLI</p>
          <h1>O meni</h1>
          <p>Upoznajte moj profesionalni put i rad.</p>
        </div>
      </header>

      {/* UVODNA BIOGRAFIJA */}
      <section className="biografija">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-md-6">
              <p className="nadnaslov">MOJA PRIČA</p>
              <h2 className="display-3 fw-bold">
                Domagoj Rojko
              </h2>
              <p>
                Ovdje ćemo predstaviti tvoju biografiju,
                profesionalni put i ljubav prema medijima.
              </p>
            </div>

            <div className="col-12 col-md-6">
              <div className="fotografija-okvir">
                <img
                  src="/slike/domagoj-naslovna2.jpg"
                  alt="Domagoj Rojko – televizijski i radijski voditelj"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DETALJNIJA PRIČA */}
      <section className="moja-prica">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-3">
              <h2>Moja priča</h2>
            </div>

            <div className="col-12 col-md-8 offset-md-1">
              <p>
                Ovdje ćemo napisati tvoju stvarnu biografiju
                i predstaviti važne dijelove tvoga puta.
              </p>

              <p>
                Posebno ćemo istaknuti iskustvo, projekte
                i profesionalni rad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VREMENSKA CRTA PROFESIONALNOG PUTA */}
      <Timeline />
    </>
  );
}

export default About;
