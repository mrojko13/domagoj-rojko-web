
import { Link } from "react-router-dom";
import "../styles/zvuci-moga-kraja.css";

function ZvuciMogaKraja() {
  return (
    <>
      <header className="zvuci-moga-kraja-uvod">
        <div className="container">
          <p className="nadnaslov">RADIO BANOVINA</p>
          <h1>Zvuci moga kraja</h1>
        </div>
      </header>

      <section className="zvuci-kraja-detalji">
        <div className="container">
          <p className="zvuci-moga-kraja-opis">
            Glazbeno-zabavna emisija svakog petka
            od 20:00 do 23:00 na Radio Banovini.
          </p>

          <p className="termin-emisije">
            <i className="bi bi-calendar-event"></i>
            Petak | 20:00 – 23:00
          </p>
        </div>
      </section>

      <section className="zvuci-kraja-uzivo">
        <div className="container">
          
<div className="zvuci-kraja-kartica">
  <div>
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
</div>


          <div className="zvuci-kraja-povratak">
            <Link to="/emisije">
              <i className="bi bi-arrow-left"></i> Sve emisije
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ZvuciMogaKraja;
