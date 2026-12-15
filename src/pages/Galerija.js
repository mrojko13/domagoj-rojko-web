
import { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import "../styles/galerija.css";

const API_URL = "https://front6.edukacija.online/backend/wp-json/wp/v2";

function Galerija() {
  const [fotografije, setFotografije] = useState([]);
  const [kategorije, setKategorije] = useState([]);
  const [odabranaKategorija, setOdabranaKategorija] = useState("sve");
  const [aktivnaFotografija, setAktivnaFotografija] = useState(0);
  const [lightboxOtvoren, setLightboxOtvoren] = useState(false);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState("");

  useEffect(() => {
    async function dohvatiPodatke() {
      try {
        setUcitavanje(true);
        setGreska("");

        const fotografijeOdgovor = await fetch(
          `${API_URL}/media?per_page=100&media_type=image&_fields=id,source_url,alt_text,title,kategorija_fotografije`
        );

        if (!fotografijeOdgovor.ok) {
          throw new Error("Fotografije nije moguće učitati.");
        }

        const fotografijePodaci = await fotografijeOdgovor.json();

        let kategorijePodaci = [];

        try {
          const kategorijeOdgovor = await fetch(
            `${API_URL}/kategorija_fotografije`
          );

          if (kategorijeOdgovor.ok) {
            kategorijePodaci = await kategorijeOdgovor.json();
          }
        } catch (error) {
          console.error("Kategorije nisu učitane:", error);
        }

        setFotografije(fotografijePodaci);
        setKategorije(kategorijePodaci);
      } catch (error) {
        setGreska(
          "Došlo je do pogreške pri učitavanju galerije. Pokušajte ponovno kasnije."
        );
      } finally {
        setUcitavanje(false);
      }
    }

    dohvatiPodatke();
  }, []);

  const filtriraneFotografije = fotografije.filter((fotografija) => {
    const kategorijeFotografije =
      fotografija.kategorija_fotografije || [];

    if (odabranaKategorija === "sve") {
      return kategorijeFotografije.length > 0;
    }

    return kategorijeFotografije.includes(
      Number(odabranaKategorija)
    );
  });

  function otvoriFotografiju(index) {
    setAktivnaFotografija(index);
    setLightboxOtvoren(true);
  }

  const prikaziPrethodnu = useCallback(() => {
    if (filtriraneFotografije.length < 2) return;

    setAktivnaFotografija((trenutna) =>
      (trenutna - 1 + filtriraneFotografije.length) %
      filtriraneFotografije.length
    );
  }, [filtriraneFotografije.length]);

  const prikaziSljedecu = useCallback(() => {
    if (filtriraneFotografije.length < 2) return;

    setAktivnaFotografija((trenutna) =>
      (trenutna + 1) % filtriraneFotografije.length
    );
  }, [filtriraneFotografije.length]);

  function zatvoriLightbox() {
    setLightboxOtvoren(false);
  }

  function promijeniKategoriju(event) {
    setOdabranaKategorija(event.target.value);
    setAktivnaFotografija(0);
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
  }, [
    lightboxOtvoren,
    prikaziPrethodnu,
    prikaziSljedecu
  ]);

  useEffect(() => {
    const prethodniOverflow = document.body.style.overflow;

    document.body.style.overflow = lightboxOtvoren
      ? "hidden"
      : prethodniOverflow;

    return () => {
      document.body.style.overflow = prethodniOverflow;
    };
  }, [lightboxOtvoren]);

  const aktivnaSlika = filtriraneFotografije[aktivnaFotografija];

  return (
    <>
    <Helmet>
  <title>Domagoj Rojko | Galerija</title>
  <meta
    name="description"
    content="Pogledajte fotografije Domagoja Rojka s televizijskih i radijskih gostovanja, snimanja emisija, glazbenih susreta i nastupa."
  />
</Helmet>
      <header className="galerija-uvod">
        <div className="container">
          <p className="nadnaslov">TRENUCI ZA PAMĆENJE</p>

          <h1>Galerija</h1>

          <span
            className="galerija-uvod-crta"
            aria-hidden="true"
          ></span>

          <p className="galerija-uvodni-tekst">
            Glazba i predivni zvuci obilježili su brojne naše emisije.
            Zavirite u trenutke iz studija i upoznajte izvođače koji
            su svojim nastupima obogatili naš program i emisije.
          </p>
        </div>
      </header>

      <section className="galerija-sadrzaj">
        <div className="container">
          <div className="galerija-filteri">
            <label htmlFor="galerija-kategorija">
              Kategorija fotografija
            </label>

            <div className="galerija-select-wrapper">
              <select
                id="galerija-kategorija"
                value={odabranaKategorija}
                onChange={promijeniKategoriju}
                aria-label="Odaberi kategoriju fotografija"
              >
                <option value="sve">Sve fotografije</option>

                {kategorije.map((kategorija) => (
                  <option
                    key={kategorija.id}
                    value={String(kategorija.id)}
                  >
                    {kategorija.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {ucitavanje && (
            <p className="galerija-status">
              Učitavanje fotografija...
            </p>
          )}

          {greska && (
            <p className="galerija-status galerija-greska">
              {greska}
            </p>
          )}

          {!ucitavanje && !greska && (
            <>
              {filtriraneFotografije.length > 0 ? (
                <div className="galerija-mreza">
                  {filtriraneFotografije.map((fotografija, index) => {
                    const naslov =
                      fotografija.title?.rendered || "Fotografija";

                    const alt =
                      fotografija.alt_text || naslov;

                    return (
                      <button
                        type="button"
                        className="galerija-kartica"
                        key={fotografija.id}
                        onClick={() => otvoriFotografiju(index)}
                        aria-label={`Uvećaj fotografiju: ${naslov}`}
                      >
                        <img
                          src={fotografija.source_url}
                          alt={alt}
                          loading="lazy"
                        />

                        <div className="galerija-kartica-overlay">
                          <span>{naslov}</span>
                          <i className="bi bi-arrows-fullscreen"></i>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="galerija-status">
                  Trenutačno nema fotografija u odabranoj kategoriji.
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {lightboxOtvoren && aktivnaSlika && (
        <div
          className="galerija-lightbox"
          onClick={zatvoriLightbox}
        >
          <button
            className="lightbox-zatvori"
            type="button"
            aria-label="Zatvori fotografiju"
            onClick={zatvoriLightbox}
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {filtriraneFotografije.length > 1 && (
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
          )}

          <div
            className="lightbox-sadrzaj"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              key={aktivnaSlika.id}
              src={aktivnaSlika.source_url}
              alt={
                aktivnaSlika.alt_text ||
                aktivnaSlika.title?.rendered ||
                "Fotografija"
              }
            />

            <p>{aktivnaSlika.title?.rendered}</p>

            <span>
              {aktivnaFotografija + 1} / {filtriraneFotografije.length}
            </span>
          </div>

          {filtriraneFotografije.length > 1 && (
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
          )}
        </div>
      )}
    </>
  );
}

export default Galerija;
