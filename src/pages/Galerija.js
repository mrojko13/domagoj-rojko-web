
import { useState, useEffect } from "react";
import "../styles/galerija.css";

const fotografije = Array.from(
  { length: 18 },
  (_, index) => `/slike/galerija${index + 1}.jpg`
);

function Galerija() {
  const [aktivnaFotografija, setAktivnaFotografija] = useState(0);
  const [lightboxOtvoren, setLightboxOtvoren] = useState(false);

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

  function zatvoriLightbox() {
    setLightboxOtvoren(false);
  }

  useEffect(() => {
    function obradiTipku(event) {
      if (!lightboxOtvoren) return;

      if (event.key === "Escape") {
        zatvoriLightbox();
      }

      if (event.key === "ArrowLeft") {
        prikaziPrethodnu();
      }

      if (event.key === "ArrowRight") {
        prikaziSljedecu();
      }
    }

    window.addEventListener("keydown", obradiTipku);

    return () => {
      window.removeEventListener("keydown", obradiTipku);
    };
  }, [lightboxOtvoren]);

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
                onClick={() => setLightboxOtvoren(true)}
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

      {lightboxOtvoren && (
        <div
          className="galerija-lightbox"
          onClick={zatvoriLightbox}
        >
          <button
            className="lightbox-zatvori"
            type="button"
            aria-label="Zatvori uvećanu fotografiju"
            onClick={zatvoriLightbox}
          >
            <i className="bi bi-x-lg"></i>
          </button>

          <button
            className="lightbox-strelica lightbox-lijevo"
            type="button"
            aria-label="Prethodna fotografija"
            onClick={(event) => {
              event.stopPropagation();
              prikaziPrethodnu();
            }}
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <img
            src={fotografije[aktivnaFotografija]}
            alt={`Domagoj Rojko – fotografija ${aktivnaFotografija + 1}`}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="lightbox-strelica lightbox-desno"
            type="button"
            aria-label="Sljedeća fotografija"
            onClick={(event) => {
              event.stopPropagation();
              prikaziSljedecu();
            }}
          >
            <i className="bi bi-chevron-right"></i>
          </button>

          <p className="lightbox-broj">
            {aktivnaFotografija + 1} / {fotografije.length}
          </p>
        </div>
      )}
    </>
  );
}

export default Galerija;
