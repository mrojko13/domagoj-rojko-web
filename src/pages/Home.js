
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import "../styles/home.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2";

// Fotografija koja je dosad bila na stranici O meni
const HERO_SLIKA =
  "https://front6.edukacija.online/backend/wp-content/uploads/2026/12/domagoj-naslovna.jpg";

function Home() {
  const [emisije, setEmisije] = useState([]);
  const [clanci, setClanci] = useState([]);

  const [ucitavanjeEmisija, setUcitavanjeEmisija] = useState(true);
  const [ucitavanjeClanka, setUcitavanjeClanka] = useState(true);

  const [greskaEmisije, setGreskaEmisije] = useState(false);
  const [greskaClanci, setGreskaClanci] = useState(false);

  useEffect(() => {
    // DOHVAT AKTIVNIH EMISIJA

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

    // DOHVAT KATEGORIJE GLAZBENA EDUKACIJA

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

  return (
    <main className="home">
      <Helmet>
        <title>Domagoj Rojko | Početna</title>
        <meta
          name="description"
          content="Službena stranica Domagoja Rojka. Glazba, ljudi i priče kroz televizijske i radijske emisije."
        />
      </Helmet>

      {/* HERO SEKCIJA */}

      <header className="hero-naslovna">
        <div className="hero-slika">
          <img
            src={HERO_SLIKA}
            alt="Domagoj Rojko"
            fetchPriority="high"
          />
        </div>

        <div className="hero-sadrzaj">
          <p className="nadnaslov">
            DOBRO DOŠLI NA MOJU STRANICU
          </p>

          <h1>Domagoj Rojko</h1>

          <h2>Glazba, ljudi i priče koje ostaju.</h2>

          <p className="hero-opis">
            Kroz televiziju i radio donosim priče o tradicionalnoj,
            narodnoj i zabavnoj glazbi. Susreti s izvođačima,
            razgovori s gostima i ljubav prema glazbi ono su što
            pokreće moj rad i svaku novu emisiju.
          </p>

          <Link to="/emisije" className="hero-gumb">
            Upoznajte moje emisije
          </Link>
        </div>
      </header>

      {/* DOBRODOŠLICA */}

      <section className="pocetna-uvod">
        <div className="container">
          <p className="nadnaslov">DOBRO DOŠLI</p>

          <h2>
            Glazba koja <span>povezuje ljude.</span>
          </h2>

          <p>
            Dobro došli na službenu stranicu Domagoja Rojka.
            Ovdje možete upoznati moj rad, televizijske i radijske
            emisije, glazbene priče, događanja i ljude koji čuvaju
            bogatstvo hrvatske glazbene tradicije.
          </p>
        </div>
      </section>

      {/* EMISIJE */}

      <section className="emisije-sekcija">
        <div className="container">
          <div className="emisije-uvod">
            <p className="nadnaslov">MOJ RAD</p>

            <h2>Emisije koje povezujemo glazbom</h2>

            <p>
              Upoznajte emisije u kojima predstavljam glazbu,
              zanimljive goste i priče koje povezuju ljude.
            </p>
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

              const opis =
                emisija.acf?.kratki_opis ||
                emisija.excerpt?.rendered?.replace(/<[^>]*>/g, "") ||
                "";

              const medij =
                emisija.acf?.naziv_medija || "Glazbena emisija";

              const fotografija =
                emisija._embedded?.["wp:featuredmedia"]?.[0];

              const slika =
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
                  <div className="emisija-zaglavlje">
                    <span className="emisija-medij">
                      {medij}
                    </span>

                    <h3>{naslov}</h3>
                  </div>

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
                  </Link>

                  <div className="emisija-info">
                    {opis && <p>{opis}</p>}

                    <Link to={poveznica}>
                      SAZNAJ VIŠE
                    </Link>
                  </div>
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
              ZANIMLJIVOSTI I EDUKACIJA
            </p>

            <h2>Glazbena edukacija</h2>

            <p>
              Upoznajte zanimljive priče, činjenice i manje poznate
              detalje iz svijeta glazbe i hrvatske glazbene tradicije.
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
