
import { useEffect, useState } from "react";

function Timeline() {
  const [dogadaji, setDogadaji] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState("");

  useEffect(() => {
    const dohvatiDogadaje = async () => {
      try {
        const apiUrl = process.env.REACT_APP_WORDPRESS_API_URL;

        if (!apiUrl) {
          throw new Error("WordPress API adresa još nije postavljena.");
        }

        const odgovor = await fetch(
          `${apiUrl}/wp-json/wp/v2/profesionalni_dogadaj?acf_format=standard&per_page=100`
        );

        if (!odgovor.ok) {
          throw new Error("Dohvaćanje događaja nije uspjelo.");
        }

        const podaci = await odgovor.json();

        const sortiraniDogadaji = podaci.sort((a, b) => {
          return Number(a.acf.godina) - Number(b.acf.godina);
        });

        setDogadaji(sortiraniDogadaji);
      } catch (error) {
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
          <p className="timeline-status">Učitavanje događaja...</p>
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

                  <p className="timeline-razdoblje">
                    {godina}
                  </p>

                  <h3
                    dangerouslySetInnerHTML={{
                      __html: dogadaj.title.rendered
                    }}
                  />

                  {opis && (
                    <p className="timeline-opis">{opis}</p>
                  )}

                  {fotografija && (
                    <img
                      className="timeline-fotografija"
                      src={fotografija}
                      alt={dogadaj.title.rendered}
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
