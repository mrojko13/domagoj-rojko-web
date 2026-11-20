import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/uhvati-ritam.css";

function UhvatiRitam() {

  const [aktivniVideo, setAktivniVideo] = useState(null);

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

  return (
    <>
      <header className="uhvati-uvod">
        <div className="container py-5">
          <p className="nadnaslov">Z1 TELEVIZIJA</p>

          <h1>Uhvati ritam uz Domagoja Rojka</h1>

          <p className="uhvati-opis">
            Glazbeno-zabavna emisija koja se svake nedjelje
            od 19:55 do 23:05 emitira na Z1 televiziji.
            Uživajte s nama uz sjajnu glazbu i zanimljive goste.
          </p>

          <p className="termin-emisije">
            <i className="bi bi-calendar-event"></i>
            Nedjelja | 19:55 - 23:05
          </p>
        </div>
      </header>

      
      {/* IZDVOJENA EPIZODA */}
      <section className="istaknuta-epizoda">
        <div className="container">
          <p className="nadnaslov">IZDVOJENO IZ ARHIVE</p>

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

            <div className="col-lg-5 istaknuti-opis">
              <p className="broj-epizode">EMISIJA 01</p>
              <h2>Uhvati ritam 18.01.2026.</h2>
              <p><strong>Gosti:</strong> Grupa Novi Sjaj</p>
              <p>
                Premijernu emisiju #01 'Uhvati ritam uz Domagoja Rojka'
                otvorili su sjajni dečki iz grupe Novi Sjaj!
              </p>
            </div>

          </div>
        </div>
      </section>

      
      {/* MODERNA VIDEO ARHIVA */}
      <section className="sve-epizode">
        <div className="container">

          <div className="arhiva-naslov">
            <p className="nadnaslov">VIDEO ARHIVA</p>
            <h2>Doživite atmosferu emisije</h2>
            <p>
              Najbolji glazbeni trenuci, odlični izvođači
              i nezaboravna druženja.
            </p>
          </div>

          <div className="arhiva-mreza">
            {epizode.map((epizoda) => (
              <article className="epizoda-kartica" key={epizoda.broj}>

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
                    className="epizoda-link"
                    onClick={() => setAktivniVideo(epizoda.video)}
                  >
                    POGLEDAJ EMISIJU
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>

              </article>
            ))}
          </div>

          <div className="arhiva-povratak">
            <Link to="/emisije" className="emisija-link">
              <i className="bi bi-arrow-left"></i> Sve emisije
            </Link>
          </div>

        </div>
      </section>

</>
  );
}

export default UhvatiRitam;
