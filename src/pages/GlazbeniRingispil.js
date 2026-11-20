
import { Link } from "react-router-dom";
import "../styles/glazbeni-ringispil.css";

function GlazbeniRingispil() {
  return (
    <>
      {/* UVOD EMISIJE */}
      <header className="ringispil-uvod">
        <div className="container">
          <p className="nadnaslov">DMC TELEVIZIJA</p>
          <h1>Glazbeni ringišpil</h1>
        </div>
      </header>

      {/* OPIS EMISIJE */}
      <section className="ringispil-detalji">
        <div className="container">
          <p className="ringispil-opis">
            Glazbeno-zabavna emisija koja se svakog utorka
            od 20:00 do 22:00 emitira na DMC televiziji.
          </p>

          <p className="termin-emisije">
            <i className="bi bi-calendar-event"></i>
            Utorak | 20:00 – 22:00
          </p>
        </div>
      </section>

      {/* VIDEO ARHIVA */}
      <section className="ringispil-playlista">
        <div className="container">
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
        </div>

        <div className="container text-center mt-5">
          <Link to="/emisije" className="emisija-link">
            <i className="bi bi-arrow-left"></i> Sve emisije
          </Link>
        </div>
      </section>
    </>
  );
}

export default GlazbeniRingispil;
