
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/shows.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2";

const RUTE_EMISIJA = [
  {
    naziv: "uhvati ritam",
    ruta: "/emisije/uhvati-ritam-uz-domagoja-rojka",
    rezervnaSlika: "/slike/uhvati-ritam.jpg",
  },
  {
    naziv: "glazbena ordinacija",
    ruta: "/emisije/glazbena-ordinacija",
    rezervnaSlika: "/slike/glazbena-ordinacija.jpg",
  },
  {
    naziv: "glazbeni ringispil",
    ruta: "/emisije/glazbeni-ringispil",
    rezervnaSlika: "/slike/glazbeni-ringispil.jpg",
  },
  {
    naziv: "zvuci moga kraja",
    ruta: "/emisije/zvuci-moga-kraja",
    rezervnaSlika: "/slike/zvuci-moga-kraja.jpg",
  },
];

function pronadiRutu(naslov) {
  const normaliziraniNaslov = naslov
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return RUTE_EMISIJA.find((emisija) =>
    normaliziraniNaslov.includes(emisija.naziv)
  );
}

function Shows() {
  const [emisije, setEmisije] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState("");

  useEffect(() => {
    let aktivan = true;

    async function dohvatiEmisije() {
      try {
        setUcitavanje(true);
        setGreska("");

        const odgovor = await fetch(
          `${API_URL}/emisija?per_page=100&_embed`
        );

        if (!odgovor.ok) {
          throw new Error("Emisije nije moguće učitati.");
        }

        const podaci = await odgovor.json();

        const aktivneEmisije = podaci
          .filter((emisija) => emisija.acf?.emisija_aktivna === true)
          .sort(
            (a, b) =>
              Number(a.acf?.redoslijed_prikaza ?? 999) -
              Number(b.acf?.redoslijed_prikaza ?? 999)
          );

        if (aktivan) {
          setEmisije(aktivneEmisije);
        }
      } catch (error) {
        if (aktivan) {
          setGreska(
            "Trenutačno nije moguće učitati emisije. Pokušajte ponovno kasnije."
          );
        }
      } finally {
        if (aktivan) {
          setUcitavanje(false);
        }
      }
    }

    dohvatiEmisije();

    return () => {
      aktivan = false;
    };
  }, []);

  useEffect(() => {
    const uvod = document.querySelector(".emisije-uvod");

    if (uvod) {
      uvod.classList.add("emisije-uvod-vidljiv");
    }

    const stavke = document.querySelectorAll(".emisija-red");

    if (!stavke.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "emisija-red-vidljiv",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -7% 0px",
      }
    );

    stavke.forEach((stavka) => observer.observe(stavka));

    return () => observer.disconnect();
  }, [emisije]);

  return (
    <>
    <Helmet>
  <title>Domagoj Rojko | Emisije</title>
  <meta
    name="description"
    content="Upoznajte televizijske i radijske emisije Domagoja Rojka. Otkrijte glazbene razgovore, gostovanja, izvođače i priče koje povezuju ljubitelje domaće glazbe."
  />
</Helmet>
      <header className="emisije-uvod">
        <div className="container">
          <p className="nadnaslov">
            TELEVIZIJSKI I MEDIJSKI PROJEKTI
          </p>

          <h1>Emisije</h1>

          <span className="emisije-uvod-crta"></span>

          <p className="emisije-uvod-opis">
            Pregled emisija i projekata u kojima sudjelujem.
          </p>
        </div>
      </header>

      <section className="popis-emisija">
        <div className="container">
          {ucitavanje && (
            <p className="emisije-status">
              Učitavanje emisija...
            </p>
          )}

          {greska && (
            <p className="emisije-status emisije-greska">
              {greska}
            </p>
          )}

          {!ucitavanje && !greska && emisije.length === 0 && (
            <p className="emisije-status">
              Trenutačno nema objavljenih emisija.
            </p>
          )}

          {!ucitavanje &&
            !greska &&
            emisije.map((emisija) => {
              const naslov =
                emisija.title?.rendered || "Emisija";

              const opis =
                emisija.acf?.kratki_opis || "";

              const medij =
                emisija.acf?.naziv_medija || "";

              const slika =
                emisija._embedded?.["wp:featuredmedia"]?.[0]
                  ?.source_url;

              const konfiguracija = pronadiRutu(naslov);
              const ruta = konfiguracija?.ruta;

              const rezervnaSlika =
                konfiguracija?.rezervnaSlika || "";

              const prikazanaSlika =
                slika || rezervnaSlika;

              const okomitaSlika =
                konfiguracija?.naziv === "zvuci moga kraja";

              return (
                <article className="emisija-red" key={emisija.id}>
                  <div className="row align-items-center g-4">
                    <div className="col-12 col-md-5">
                      {ruta ? (
                        <Link
                          to={ruta}
                          className="emisija-vizual-link"
                          aria-label={`Saznaj više o emisiji ${naslov}`}
                        >
                          <div
                            className={`emisija-vizual ${
                              okomitaSlika
                                ? "emisija-vizual-okomita"
                                : ""
                            }`}
                          >
                            {prikazanaSlika && (
                              <img
                                src={prikazanaSlika}
                                alt={naslov}
                                loading="lazy"
                              />
                            )}
                          </div>
                        </Link>
                      ) : (
                        <div className="emisija-vizual">
                          {prikazanaSlika && (
                            <img
                              src={prikazanaSlika}
                              alt={naslov}
                              loading="lazy"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <div className="col-12 col-md-7 emisija-tekst">
                      {medij && (
                        <p className="nadnaslov">
                          {medij}
                        </p>
                      )}

                      <h2>
                        {ruta ? (
                          <Link
                            to={ruta}
                            className="emisija-naslov-link"
                          >
                            {naslov}
                          </Link>
                        ) : (
                          naslov
                        )}
                      </h2>

                      {opis && <p className="emisija-opis">{opis}</p>}

                      {ruta && (
                        <Link
                          to={ruta}
                          className="emisija-link"
                        >
                          Saznajte više
            
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
        </div>
      </section>
    </>
  );
}

export default Shows;
