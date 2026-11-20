import { useState } from "react";
import "../styles/galerija.css";

const fotografije = Array.from(
  { length: 18 },
  (_, index) => `/slike/galerija${index + 1}.jpg`
);

function Galerija() {
  const [aktivnaFotografija, setAktivnaFotografija] = useState(0);

  function prikaziPrethodnu() {
    setAktivnaFotografija((trenutna) =>
      (trenutna - 1 + fotografije.length) % fotografije.length
    );
  }

  function prikaziSljedecu() {
    setAktivnaFotografija((trenutna) =>
      (trenutna + 1) % fotografije.length
    );
  }

  return (
    <>
      <header className="galerija-uvod">
        <div className="container">
          <p className="nadnaslov">TRENUTCI ZA PAMĆENJE</p>
          <h1>Galerija</h1>
          <p>
            Zavirite iza kulisa televizijskih i radijskih emisija,
            upoznajte goste, suradnike i glazbene trenutke
            koji obilježavaju moj profesionalni put.
          </p>
        </div>
      </header>

      <section className="galerija-sadrzaj">
        <div className="container">
          <div className="galerija-slider">
            <button
              className="galerija-strelica galerija-lijevo"
              type="button"
              aria-label="Prethodna fotografija"
              onClick={prikaziPrethodnu}
            >
              <i className="bi bi-chevron-left"></i>
            </button>

            <div className="galerija-slajdovi">
              <img
                className="galerija-slika aktivna"
                src={fotografije[aktivnaFotografija]}
                alt={`Domagoj Rojko – fotografija ${aktivnaFotografija + 1}`}
              />
            </div>

            <button
              className="galerija-strelica galerija-desno"
              type="button"
              aria-label="Sljedeća fotografija"
              onClick={prikaziSljedecu}
            >
              <i className="bi bi-chevron-right"></i>
            </button>

            <p className="galerija-broj" aria-live="polite">
              {aktivnaFotografija + 1} / {fotografije.length}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Galerija;