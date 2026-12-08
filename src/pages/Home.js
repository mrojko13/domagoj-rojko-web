
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import "../styles/home.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2";

const HERO_SLIKA =
  "https://front6.edukacija.online/backend/wp-content/uploads/2026/12/domagoj-naslovna.jpg";

function Home() {
  const [emisije, setEmisije] = useState([]);
  const [clanci, setClanci] = useState([]);

  const [ucitavanjeEmisija, setUcitavanjeEmisija] = useState(true);
  const [ucitavanjeClanka, setUcitavanjeClanka] = useState(true);

  const [greskaEmisije, setGreskaEmisije] = useState(false);
  const [greskaClanci, setGreskaClanci] = useState(false);

  const [uvodVidljiv, setUvodVidljiv] = useState(false);
  const [emisijeVidljive, setEmisijeVidljive] = useState(false);

  /* =========================================
     DOHVAĆANJE PODATAKA IZ WORDPRESSA
  ========================================= */

  useEffect(() => {
    fetch(`${API_URL}/emisija?_embed&per_page=100`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Greška pri dohvaćanju emisija.");
        }

        return response.json();
      })
      .then((data) => {
        const aktivneEmisije = data
          .filter(
            (emisija) =>
              emisija.acf?.emisija_aktivna !== false &&
              emisija.acf?.emisija_aktivna !== 0 &&
              emisija.acf?.emisija_aktivna !== "0"
          )
          .sort((a, b) => {
            const redoslijedA =
              Number(a.acf?.redoslijed_prikaza) || 999;

            const redoslijedB =
              Number(b.acf?.redoslijed_prikaza) || 999;

            return redoslijedA - redoslijedB;
          });

        setEmisije(aktivneEmisije);
        setUcitavanjeEmisija(false);
      })
      .catch((error) => {
        console.error(error);
        setGreskaEmisije(true);
        setUcitavanjeEmisija(false);
      });

    fetch(`${API_URL}/categories?slug=glazbena-edukacija`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Greška pri dohvaćanju kategorije.");
        }

        return response.json();
      })
      .then((kategorije) => {
        if (!kategorije.length) {
          throw new Error(
            "Kategorija Glazbena edukacija nije pronađena."
          );
        }

        const kategorijaId = kategorije[0].id;

        return fetch(
          `${API_URL}/posts?_embed&per_page=3&orderby=date&order=desc&categories=${kategorijaId}`
        );
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Greška pri dohvaćanju članaka.");
        }

        return response.json();
      })
      .then((data) => {
        setClanci(data);
        setUcitavanjeClanka(false);
      })
      .catch((error) => {
        console.error(error);
        setGreskaClanci(true);
        setUcitavanjeClanka(false);
      });
  }, []);

  /* =========================================
     ANIMACIJA UVODNE SEKCIJE
  ========================================= */

  useEffect(() => {
    const sekcija = document.querySelector(".pocetna-uvod");

    if (!sekcija) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setUvodVidljiv(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(sekcija);

    return () => observer.disconnect();
  }, []);

  /* =========================================
     ANIMACIJA SEKCIJE EMISIJA
  ========================================= */

  useEffect(() => {
    const sekcija = document.querySelector(".emisije-sekcija");

    if (!sekcija) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEmisijeVidljive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(sekcija);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="home">
      <Helmet>
        <title>Domagoj Rojko | Početna</title>
        <meta
          name="description"
          content="Službena stranica Domagoja Rojka. Televizijske i radijske emisije, glazba i zanimljivi susreti."
        />
      </Helmet>

      {/* HERO */}

      <header className="hero-naslovna">
        <div className="hero-slika">
          <img
            src={HERO_SLIKA}
            alt="Domagoj Rojko"
            fetchPriority="high"
          />
        </div>

        <div className="hero-sadrzaj">
          <h1>Domagoj Rojko</h1>
          <h2>Glazba, ljudi i priče koje ostaju</h2>

          <p className="hero-opis">
            Moj profesionalni put obilježili su susreti s ljudima,
            rad pred kamerama i mikrofonom te želja da zanimljive
            priče približim publici.
          </p>
        </div>
      </header>

      {/* UVOD U MOJ RAD */}

      <section
        className={`pocetna-uvod ${
          uvodVidljiv ? "uvod-animacija" : ""
        }`}
      >
        <div className="container">
          <h2>
            Upoznajte <span>moj rad</span>
          </h2>

          <p>
            Od glazbenih nastupa i razgovora s izvođačima do
            zanimljivih tema i susreta s gostima, svaka emisija
            donosi drukčiji sadržaj i novu perspektivu.
          </p>

        </div>
      </section>

      {/* EMISIJE */}

      <section
        className={`emisije-sekcija ${
          emisijeVidljive ? "emisije-animacija" : ""
        }`}
      >
        <div className="container">
          <div className="emisije-uvod">
            <p className="emisije-nadnaslov">EMISIJE</p>
          </div>

          {ucitavanjeEmisija && (
            <p className="emisije-status">
              Učitavanje emisija...
            </p>
          )}

          {greskaEmisije && (
            <p className="emisije-status">
              Trenutačno nije moguće učitati emisije.
            </p>
          )}

          {!ucitavanjeEmisija &&
            !greskaEmisije &&
            emisije.length === 0 && (
              <p className="emisije-status">
                Trenutačno nema objavljenih emisija.
              </p>
            )}

          <div className="emisije-grid">
            {emisije.map((emisija) => {
              const naslov =
                emisija.title?.rendered || "Emisija";

              const medij =
                emisija.acf?.naziv_medija || "Emisija";

              const fotografija =
                emisija._embedded?.["wp:featuredmedia"]?.[0];

              const slika =
                fotografija?.media_details?.sizes?.large?.source_url ||
                fotografija?.media_details?.sizes?.medium_large?.source_url ||
                fotografija?.source_url;

              const altTekst =
                fotografija?.alt_text || naslov;

              const poveznica = `/emisije/${emisija.slug}`;

              return (
                <article
                  className="emisija-kartica"
                  key={emisija.id}
                >
                  <Link
                    to={poveznica}
                    className="emisija-slika-link"
                    aria-label={`Saznaj više o emisiji ${naslov}`}
                  >
                    {slika ? (
                      <img src={slika} alt={altTekst} />
                    ) : (
                      <div className="emisija-bez-slike">
                        Fotografija uskoro
                      </div>
                    )}

                    <div className="emisija-slika-sadrzaj">
                      <span className="emisija-medij">
                        {medij}
                      </span>

                      <h3>{naslov}</h3>

                      <span className="emisija-pogledaj">
                        Pogledaj emisiju <span>→</span>
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLAZBENA EDUKACIJA */}

      <section className="blog-sekcija">
        <div className="container">
          <div className="blog-uvod">
            <p className="nadnaslov">
              ZANIMLJIVOSTI I EDUKACIJE
            </p>

            <h2>Glazbena edukacija</h2>

            <p>
              Upoznajte zanimljive priče, činjenice i manje
              poznate detalje iz svijeta glazbe i hrvatske
              glazbene tradicije.
            </p>
          </div>

          {ucitavanjeClanka && (
            <p className="blog-status">
              Učitavanje članaka...
            </p>
          )}

          {greskaClanci && (
            <p className="blog-status">
              Trenutačno nije moguće učitati članke iz glazbene edukacije.
            </p>
          )}

          {!ucitavanjeClanka &&
            !greskaClanci &&
            clanci.length === 0 && (
              <p className="blog-status">
                Trenutačno nema objavljenih članaka u kategoriji Glazbena edukacija.
              </p>
            )}

          <div className="blog-grid">
            {clanci.map((clanak) => {
              const naslov =
                clanak.title?.rendered || "Blog članak";

              const opis =
                clanak.excerpt?.rendered
                  ?.replace(/<[^>]*>/g, "")
                  .trim() || "";

              const fotografija =
                clanak._embedded?.["wp:featuredmedia"]?.[0];

              const slika =
                fotografija?.media_details?.sizes?.medium_large?.source_url ||
                fotografija?.source_url;

              const altTekst =
                fotografija?.alt_text || naslov;

              const poveznica = `/blog/${clanak.slug}`;

              return (
                <article
                  className="blog-kartica"
                  key={clanak.id}
                >
                  <Link
                    to={poveznica}
                    className="blog-slika-link"
                    aria-label={`Pročitaj članak: ${naslov}`}
                  >
                    {slika ? (
                      <img src={slika} alt={altTekst} />
                    ) : (
                      <div className="blog-bez-slike">
                        Fotografija uskoro
                      </div>
                    )}
                  </Link>

                  <div className="blog-info">
                    <Link
                      to={poveznica}
                      className="blog-tekst-link"
                    >
                      <h3>{naslov}</h3>
                      {opis && <p>{opis}</p>}
                    </Link>

                    <Link
                      to={poveznica}
                      className="blog-cta"
                    >
                      PROČITAJ VIŠE
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="blog-sve">
            <Link to="/blog">SVI ČLANCI</Link>
          </div>
        </div>
      </section>

      {/* KONTAKT */}

      <section className="kontakt-poziv">
        <div className="container">
          <p className="nadnaslov">
            IMATE PITANJE, PRIJEDLOG ILI GLAZBENU ŽELJU?
          </p>

          <h2>
            Povežimo se kroz
            <span> glazbu i priče.</span>
          </h2>

          <Link to="/kontakt" className="kontakt-gumb">
            Kontaktirajte me
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
