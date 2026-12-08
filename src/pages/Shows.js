
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
    ruta: "/emisije/glazbena-ordinacija-domagoj-rojko",
    rezervnaSlika: "/slike/glazbena-ordinacija.jpg",
  },
  {
    naziv: "glazbeni ringispil",
    ruta: "/emisije/glazbeni-ringispil-domagoj-rojko",
    rezervnaSlika: "/slike/glazbeni-ringispil.jpg",
  },
  {
    naziv: "zvuci moga kraja",
    ruta: "/emisije/zvuci-moga-kraja-radio-banovina-domagoj-rojka",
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

        setEmisije(aktivneEmisije);
      } catch (error) {
        setGreska(
          "Trenutačno nije moguće učitati emisije. Pokušajte ponovno kasnije."
        );
      } finally {
        setUcitavanje(false);
      }
    }

    dohvatiEmisije();
  }, []);

  return (
    <>
      <header className="emisije-uvod">
        <div className="container">
          <p className="nadnaslov">
            TELEVIZIJSKI I MEDIJSKI PROJEKTI
          </p>

          <h1>Emisije</h1>

          <p>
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

              return (
                <div className="emisija-red" key={emisija.id}>
                  <div className="row align-items-center g-4">

                    <div className="col-12 col-md-5">
                      {ruta ? (
                        <Link
                          to={ruta}
                          className="emisija-vizual-link"
                        >
                          <div
                            className={`emisija-vizual ${
                              konfiguracija?.naziv ===
                              "zvuci moga kraja"
                                ? "emisija-vizual-okomita"
                                : ""
                            }`}
                          >
                            {prikazanaSlika && (
                              <img
                                src={prikazanaSlika}
                                alt={naslov}
                                className="img-fluid"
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
                              className="img-fluid"
                              loading="lazy"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <div className="col-12 col-md-7">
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

                      {opis && <p>{opis}</p>}

                      {ruta && (
                        <Link
                          to={ruta}
                          className="emisija-link"
                        >
                          Saznaj više{" "}
                          <i className="bi bi-arrow-right"></i>
                        </Link>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}

        </div>
      </section>
    </>
  );
}

export default Shows;
