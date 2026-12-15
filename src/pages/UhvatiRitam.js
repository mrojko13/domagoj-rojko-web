
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../styles/uhvati-ritam.css";

const epizode = [
  {
    broj: "02",
    datum: "25.01.2026.",
    gosti: "Remix Band HR",
    opis: "Druga emisija, a atmosfera sve bolja! Remix Band HR oduševio nas je energijom i repertoarom.",
    video: "1HC43BWuCOE"
  },
  {
    broj: "03",
    datum: "01.02.2026.",
    gosti: "Pet tambura",
    opis: "Osječka institucija zabave donijela je večer punu emocija i ponosa.",
    video: "cQfs0vKOf0M"
  },
  {
    broj: "04",
    datum: "22.02.2026.",
    gosti: "Panamera Band",
    opis: "Za pravu domaću feštu pobrinuo se sjajni Panamera Band!",
    video: "l_rPT43QzOo"
  },
  {
    broj: "05",
    datum: "01.03.2026.",
    gosti: "TS San",
    opis: "Vrhunski tamburaši iz Vinkovaca donijeli su srce Slavonije u studio.",
    video: "eSiNU5dCDAY"
  },
  {
    broj: "06",
    datum: "08.03.2026.",
    gosti: "Marko Križanović & TS Misija",
    opis: "Tamburaška emocija i sjajna glazba obilježili su ovu emisiju.",
    video: "hL55ZnEB7t0"
  },
  {
    broj: "07",
    datum: "15.03.2026.",
    gosti: "Casino Royale Band",
    opis: "Bend koji svira apsolutno sve i donosi vrhunsku atmosferu!",
    video: "IC5G3HdejYY"
  },
  {
    broj: "08",
    datum: "29.03.2026.",
    gosti: "Bonita Band",
    opis: "Puno smijeha, pozitivne energije i glazbe za pamćenje.",
    video: "2aaQeoiw-g4"
  },
  {
    broj: "09",
    datum: "12.04.2026.",
    gosti: "TS Velebit",
    opis: "Prava lička veselica i atmosfera koja se pamti!",
    video: "fwl2edcukF4"
  },
  {
    broj: "10",
    datum: "19.04.2026.",
    gosti: "Marija Pavković i TS Žeteoci",
    opis: "Istinska legenda tamburaške glazbe i fantastični TS Žeteoci!",
    video: "rj7TVIf3Daw"
  }
];

function UhvatiRitam() {
  const [aktivniVideo, setAktivniVideo] = useState(null);

  useEffect(() => {
    const elementi = document.querySelectorAll(
      ".istaknuta-epizoda, .arhiva-naslov, .epizoda-kartica"
    );

    if (!elementi.length) return;

    // Ako preglednik ne podržava observer, sadržaj ostaje vidljiv.
    if (!("IntersectionObserver" in window)) return;

    elementi.forEach((element) => {
      element.classList.add("animacija-priprema");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "animacija-vidljiva",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px"
      }
    );

    elementi.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>Domagoj Rojko | Uhvati ritam uz Domagoja Rojka</title>
        <meta
          name="description"
          content="Uhvati ritam uz Domagoja Rojka donosi nastupe bendova, glazbene goste i domaću narodnu, tradicionalnu i zabavnu glazbu iz Hrvatske i susjednih krajeva."
        />
      </Helmet>

      {/* UVOD EMISIJE */}

      <header className="uhvati-uvod">
        <div className="container">
          <p className="nadnaslov">Z1 TELEVIZIJA</p>

          <h1>Uhvati Ritam uz Domagoja Rojka</h1>

          <p className="uhvati-opis">
            Glazbeno-zabavna emisija koja svake nedjelje
            donosi odličnu glazbu, zanimljive goste i
            atmosferu za pamćenje.
          </p>

          <div className="termin-emisije">
            <i className="bi bi-calendar-event"></i>
            <span>Nedjelja</span>
            <span className="termin-razdjelnik">|</span>
            <span>19:55 – 23:05</span>
          </div>
        </div>
      </header>

      {/* IZDVOJENA EPIZODA */}

      <section
        className="istaknuta-epizoda"
        aria-labelledby="istaknuta-naslov"
      >
        <div className="container">
          <div className="sekcija-nadnaslov">
            <span className="nadnaslov">IZDVOJENO</span>
          </div>

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div className="istaknuti-video">
                {aktivniVideo === "pJIpoTuFTyA" ? (
                  <iframe
                    src="https://www.youtube.com/embed/pJIpoTuFTyA?autoplay=1"
                    title="Prva epizoda emisije Uhvati ritam"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <button
                    type="button"
                    className="istaknuti-pokreni"
                    onClick={() => setAktivniVideo("pJIpoTuFTyA")}
                    aria-label="Pokreni prvu epizodu emisije Uhvati ritam"
                  >
                    <img
                      src="https://i.ytimg.com/vi/pJIpoTuFTyA/hqdefault.jpg"
                      alt="Prva epizoda emisije Uhvati ritam"
                    />

                    <span className="play-gumb">
                      <i className="bi bi-play-fill"></i>
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="istaknuti-opis">
                <p className="broj-epizode">EMISIJA 01</p>

                <h2 id="istaknuta-naslov">
                  Uhvati ritam 18.01.2026.
                </h2>

                <p className="istaknuti-gosti">
                  <strong>Gosti:</strong> Grupa Novi Sjaj
                </p>

                <p>
                  Premijernu emisiju „Uhvati ritam uz Domagoja
                  Rojka” otvorili su sjajni dečki iz grupe
                  Novi Sjaj!
                </p>

                <button
                  type="button"
                  className="uhvati-cta"
                  onClick={() => setAktivniVideo("pJIpoTuFTyA")}
                >
                  POGLEDAJTE
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO ARHIVA */}

      <section
        className="sve-epizode"
        aria-labelledby="arhiva-naslov"
      >
        <div className="container">
          <div className="arhiva-naslov">
            <p className="nadnaslov">VIDEO ARHIVA</p>

            <h2 id="arhiva-naslov">
              Doživite atmosferu emisije
            </h2>

            <p>
              Najbolji glazbeni trenuci, odlični izvođači
              i nezaboravna druženja.
            </p>
          </div>

          <div className="arhiva-mreza">
            {epizode.map((epizoda) => (
              <article
                className="epizoda-kartica"
                key={epizoda.broj}
              >
                <div className="epizoda-video">
                  {aktivniVideo === epizoda.video ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${epizoda.video}?autoplay=1`}
                      title={`Uhvati ritam - emisija ${epizoda.broj}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <button
                      type="button"
                      className="epizoda-pokreni"
                      onClick={() => setAktivniVideo(epizoda.video)}
                      aria-label={`Pokreni emisiju ${epizoda.broj}`}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${epizoda.video}/hqdefault.jpg`}
                        alt={`Video emisije Uhvati ritam ${epizoda.broj}`}
                        loading="lazy"
                      />

                      <span className="play-gumb">
                        <i className="bi bi-play-fill"></i>
                      </span>
                    </button>
                  )}
                </div>

                <div className="epizoda-info">
                  <div className="epizoda-meta">
                    <span>EMISIJA {epizoda.broj}</span>
                    <span>{epizoda.datum}</span>
                  </div>

                  <h3>{epizoda.gosti}</h3>

                  <p>{epizoda.opis}</p>

                  <button
                    type="button"
                    className="epizoda-link"
                    onClick={() => setAktivniVideo(epizoda.video)}
                  >
                    POGLEDAJTE
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="arhiva-povratak">
            <Link to="/emisije" className="emisija-link">
              <i className="bi bi-arrow-left"></i>
              SVE EMISIJE
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default UhvatiRitam;
