
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/glazbeni-ringispil.css";

function GlazbeniRingispil() {
  return (
    <>
    <Helmet>
  <title>Domagoj Rojko | Glazbeni ringišpil</title>
  <meta
    name="description"
    content="Glazbeni ringišpil s Domagojem Rojkom spaja razgovore s gostima, glazbene videospotove, vijesti sa scene i zabavnu, narodnu i tamburašku glazbu."
  />
</Helmet>
      <header className="ringispil-uvod">
        <div className="container">
          <p className="nadnaslov">DMC TELEVIZIJA</p>

          <h1>Glazbeni ringišpil</h1>

          <p className="ringispil-opis">
            Glazbeno-zabavna emisija koja spaja razgovore
            s gostima i glazbene spotove.
          </p>

          <div className="ringispil-termin">
            <i className="bi bi-calendar-event"></i>
            <span>Utorak</span>
            <span>|</span>
            <span>20:00 – 22:00</span>
          </div>
        </div>
      </header>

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

          <div className="ringispil-povratak">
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

export default GlazbeniRingispil;
