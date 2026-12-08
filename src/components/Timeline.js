
import { useEffect, useState } from "react";
import "../styles/timeline.css";

function Timeline() {
  const [dogadaji, setDogadaji] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState("");

  useEffect(() => {
    const dohvatiDogadaje = async () => {
      try {
        const apiUrl = process.env.REACT_APP_WORDPRESS_API_URL;

        if (!apiUrl) {
          throw new Error("WordPress API adresa nije postavljena.");
        }

        // Uklanjamo eventualnu kosu crtu na kraju adrese.
        const osnovnaAdresa = apiUrl.replace(/\/+$/, "");

        const odgovor = await fetch(
          `${osnovnaAdresa}/wp-json/wp/v2/profesionalni_dogadaj?acf_format=standard&per_page=100`
        );

        if (!odgovor.ok) {
          throw new Error("Dohvaćanje događaja nije uspjelo.");
        }

        const podaci = await odgovor.json();

        if (!Array.isArray(podaci)) {
          throw new Error("Podaci s WordPressa nisu u očekivanom obliku.");
        }

        // Sortiramo događaje kronološki, od najstarijeg prema najnovijem.
        const sortiraniDogadaji = [...podaci].sort((a, b) => {
          const godinaA = Number(a.acf?.godina ?? 0);
          const godinaB = Number(b.acf?.godina ?? 0);

          return godinaA - godinaB;
        });

        setDogadaji(sortiraniDogadaji);
      } catch (error) {
        console.error("Greška pri dohvaćanju vremenske crte:", error);
        setGreska(error.message);
      } finally {
        setUcitavanje(false);
      }
    };

    dohvatiDogadaje();
  }, []);

  if (ucitavanje) {
    return (
      <section className="vremenska-crta">
        <div className="container">
          <p className="timeline-status">
            Učitavanje događaja...
          </p>
        </div>
      </section>
    );
  }

  if (greska) {
    return (
      <section className="vremenska-crta">
        <div className="container">
          <p className="timeline-status">
            Događaji trenutačno nisu dostupni.
          </p>
        </div>
      </section>
    );
  }

  if (dogadaji.length === 0) {
    return (
      <section className="vremenska-crta">
        <div className="container">
          <p className="timeline-status">
            Događaji će uskoro biti objavljeni.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="vremenska-crta">
      <div className="container">
        <div className="vremenska-crta-naslov">
          <p className="nadnaslov">MOJ PROFESIONALNI PUT</p>

          <h2>Priča kroz godine</h2>

          <p>
            Važni trenuci, projekti i iskustva koji su
            oblikovali moj profesionalni put.
          </p>
        </div>

        <div className="timeline">
          {dogadaji.map((dogadaj) => {
            const godina = dogadaj.acf?.godina;
            const kategorija = dogadaj.acf?.kategorija;
            const opis = dogadaj.acf?.kratki_opis;
            const fotografija = dogadaj.acf?.fotografija;
            const naslov = dogadaj.title?.rendered || "Profesionalni događaj";

            return (
              <article
                className="timeline-stavka"
                key={dogadaj.id}
              >
                <div className="timeline-tocka"></div>

                <div className="timeline-kartica">
                  {kategorija && (
                    <span className="timeline-kategorija">
                      {kategorija}
                    </span>
                  )}

                  {godina && (
                    <p className="timeline-razdoblje">
                      {godina}
                    </p>
                  )}

                  <h3>{naslov}</h3>

                  {opis && (
                    <p className="timeline-opis">
                      {opis}
                    </p>
                  )}

                  {fotografija && (
                    <img
                      className="timeline-fotografija"
                      src={fotografija}
                      alt={naslov}
                      loading="lazy"
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
