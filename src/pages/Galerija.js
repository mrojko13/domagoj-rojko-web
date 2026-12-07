
import { useState, useEffect } from "react";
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

        const [fotografijeOdgovor, kategorijeOdgovor] =
          await Promise.all([
            fetch(
              `${API_URL}/media?per_page=100&media_type=image&_fields=id,source_url,alt_text,title,kategorija_fotografije`
            ),
            fetch(
              `${API_URL}/kategorija_fotografije`
            ),
          ]);

        if (!fotografijeOdgovor.ok || !kategorijeOdgovor.ok) {
          throw new Error("Podatke nije moguće učitati.");
        }

        const fotografijePodaci = await fotografijeOdgovor.json();
        const kategorijePodaci = await kategorijeOdgovor.json();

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
    if (odabranaKategorija === "sve") {
      return (fotografija.kategorija_fotografije || []).length > 0;
    }

    return (fotografija.kategorija_fotografije || []).includes(
      Number(odabranaKategorija)
    );
  });

  function otvoriFotografiju(index) {
    setAktivnaFotografija(index);
    setLightboxOtvoren(true);
  }

  function prikaziPrethodnu() {
    setAktivnaFotografija((trenutna) =>
      (trenutna - 1 + filtriraneFotografije.length) %
      filtriraneFotografije.length
    );
  }

  function prikaziSljedecu() {
    setAktivnaFotografija((trenutna) =>
      (trenutna + 1) % filtriraneFotografije.length
    );
  }

  function zatvoriLightbox() {
    setLightboxOtvoren(false);
  }

  function promijeniKategoriju(id) {
    setOdabranaKategorija(id);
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
  }, [lightboxOtvoren, filtriraneFotografije.length]);

  const aktivnaSlika = filtriraneFotografije[aktivnaFotografija];

  return (
    <>
      <header className="galerija-uvod">
        <div className="container">
          <p className="nadnaslov">TRENUCI ZA PAMĆENJE</p>

          <h1>Galerija</h1>

          <p>
            Glazba i predivni zvuci obilježili su
            brojne naše emisije. Zavirite u trenutke iz studija i upoznajte
            izvođače koji su svojim nastupima obogatili naš program i emisije.
          </p>
        </div>
      </header>

      <section className="galerija-sadrzaj">
        <div className="container">

          <div className="galerija-naslov">
            <span>IZ MOJE ARHIVE</span>
            <h2>Glazbena gostovanja</h2>
            <p>
              Fotografije s glazbenih gostovanja i susreta
              s izvođačima uživo.
            </p>
          </div>

          <div className="galerija-filteri">
            <button
              type="button"
              className={
                odabranaKategorija === "sve" ? "aktivan" : ""
              }
              onClick={() => promijeniKategoriju("sve")}
            >
              Sve fotografije
            </button>

            {kategorije.map((kategorija) => (
              <button
                key={kategorija.id}
                type="button"
                className={
                  Number(odabranaKategorija) === kategorija.id
                    ? "aktivan"
                    : ""
                }
                onClick={() =>
                  promijeniKategoriju(String(kategorija.id))
                }
              >
                {kategorija.name}
              </button>
            ))}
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
                  Trenutačno nema fotografija u ovoj kategoriji.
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
              src={aktivnaSlika.source_url}
              alt={aktivnaSlika.alt_text || aktivnaSlika.title?.rendered}
            />

            <p>
              {aktivnaSlika.title?.rendered}
            </p>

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
