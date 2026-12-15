
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "../styles/glazbena-karta.css";

const API_URL =
  "https://front6.edukacija.online/backend/wp-json/wp/v2";

const kategorijaSlug = "glazbena-karta-hrvatske";

const regije = [
  { id: "sredisnja", naziv: "Središnja Hrvatska" },
  { id: "slavonija", naziv: "Slavonija, Baranja i Srijem" },
  { id: "medimurje", naziv: "Međimurje i Podravina" },
  { id: "zagorje", naziv: "Hrvatsko zagorje i Prigorje" },
  { id: "lika", naziv: "Lika i Gorski kotar" },
  { id: "istra", naziv: "Istra i Primorje" },
  { id: "dalmacija", naziv: "Dalmacija" },
];

function prepoznajRegiju(post) {
  const slug = (post.slug || "").toLowerCase();

  const naslov = (post.title?.rendered || "")
    .replace(/<[^>]*>/g, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (slug.includes("sredisnja") || naslov.includes("sredisnja hrvatska"))
    return "sredisnja";

  if (slug.includes("slavonija") || naslov.includes("slavonija"))
    return "slavonija";

  if (slug.includes("medimurje") || naslov.includes("medimurje"))
    return "medimurje";

  if (slug.includes("zagorje") || naslov.includes("zagorje"))
    return "zagorje";

  if (slug.includes("lika") || naslov.includes("lika"))
    return "lika";

  if (slug.includes("istra") || naslov.includes("istra"))
    return "istra";

  if (slug.includes("dalmacija") || naslov.includes("dalmacija"))
    return "dalmacija";

  return null;
}

function GlazbenaKarta() {
  const [aktivnaRegija, setAktivnaRegija] = useState(null);
  const [objave, setObjave] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState("");

  // DOHVAT REGIONALNIH ČLANAKA IZ WORDPRESSA
  useEffect(() => {
    const controller = new AbortController();

    async function dohvatiObjave() {
      try {
        setUcitavanje(true);
        setGreska("");

        const kategorijeResponse = await fetch(
          `${API_URL}/categories?slug=${kategorijaSlug}`,
          { signal: controller.signal }
        );

        if (!kategorijeResponse.ok) {
          throw new Error("Nije moguće dohvatiti WordPress kategoriju.");
        }

        const kategorije = await kategorijeResponse.json();

        if (!kategorije.length) {
          throw new Error(
            "Kategorija Glazbena karta Hrvatske nije pronađena."
          );
        }

        const kategorijaId = kategorije[0].id;

        const objaveResponse = await fetch(
          `${API_URL}/posts?categories=${kategorijaId}&_embed&per_page=100`,
          { signal: controller.signal }
        );

        if (!objaveResponse.ok) {
          throw new Error("Nije moguće dohvatiti regionalne objave.");
        }

        const podaci = await objaveResponse.json();
        setObjave(podaci);
      } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Greška pri dohvaćanju Glazbene karte:", error);
        setGreska(error.message);
      } finally {
        if (!controller.signal.aborted) {
          setUcitavanje(false);
        }
      }
    }

    dohvatiObjave();

    return () => controller.abort();
  }, []);

  // ZATVARANJE TIPKOM ESCAPE I ZAKLJUČAVANJE POZADINSKOG SCROLLA
  useEffect(() => {
    if (!aktivnaRegija) return;

    function zatvoriTipkom(event) {
      if (event.key === "Escape") {
        setAktivnaRegija(null);
      }
    }

    document.addEventListener("keydown", zatvoriTipkom);

    const prethodniOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", zatvoriTipkom);
      document.body.style.overflow = prethodniOverflow;
    };
  }, [aktivnaRegija]);

  function odaberiRegiju(id) {
    setAktivnaRegija((trenutnaRegija) =>
      trenutnaRegija === id ? null : id
    );
  }

  function zatvoriProzor() {
    setAktivnaRegija(null);
  }

  function obradiTipkovnicu(event, id) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      odaberiRegiju(id);
    }
  }

  const odabranaRegija = regije.find(
    (regija) => regija.id === aktivnaRegija
  );

  const objavaRegije = objave.find(
    (post) => prepoznajRegiju(post) === aktivnaRegija
  );

  // ISTAKNUTA FOTOGRAFIJA IZ WORDPRESSA
  const fotografija =
    objavaRegije?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const altFotografije =
    objavaRegije?._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
    odabranaRegija?.naziv ||
    "";

  const naslovObjave = objavaRegije?.title?.rendered || "";

  // WORDPRESS SADRŽAJ ČLANKA
  const sadrzajObjave = objavaRegije?.content?.rendered
    ? objavaRegije.content.rendered.replace(
        /<h1\b[^>]*>[\s\S]*?<\/h1>/i,
        ""
      )
    : "";

  // PROVJERA POSTOJI LI FOTOGRAFIJA VEĆ UNUTAR ČLANKA
  const imaFotografijuUSadrzaju = /<img\b/i.test(sadrzajObjave);

  return (
  <>
    <Helmet>
      <title>Domagoj Rojko | Glazbena karta Hrvatske</title>
      <meta
        name="description"
        content="Istražite glazbenu kartu Hrvatske i upoznajte bogatstvo glazbene tradicije, tamburaške baštine, izvođača i posebnosti različitih hrvatskih krajeva."
      />
    </Helmet>

    {/* UVOD */}
   
      <header className="glazbena-hrvatska-uvod">
        <div className="container">
        

          <h1>
            Glazbena karta <span>Hrvatske</span>
          </h1>

          <p className="uvod-opis">
            Odaberi područje na karti ili u popisu i upoznaj glazbenu
            baštinu, instrumente i tradiciju hrvatskih krajeva.
          </p>
        </div>
      </header>

      {/* INTERAKTIVNA KARTA */}
      <section className="karta-hrvatske" id="glazbenaKarta">
        <div className="container">
          <div className="karta-raspored">

            {/* KARTA */}
            <div className="karta-glavni-stupac">
              <div className="karta-velika-okvir">
                <div className="karta-naslov">
      
                  <h2>Odaberi područje na karti</h2>
                </div>

                <svg
                  id="glazbenaKartaSvg"
                  className="glazbena-svg"
                  viewBox="0 0 760 640"
                  role="group"
                  aria-label="Interaktivna glazbena karta Hrvatske"
                >
                  <g className="ukrasne-note">
                    <text x="60" y="100">♫</text>
                    <text x="655" y="365">♪</text>
                    <text x="90" y="500">♫</text>
                    <text x="570" y="65">♪</text>
                  </g>

                  {/* MEĐIMURJE I PODRAVINA */}
                  <path
                    id="medimurje"
                    role="button"
                    tabIndex="0"
                    aria-label="Međimurje i Podravina"
                    aria-pressed={aktivnaRegija === "medimurje"}
                    className={`glazbena-regija regija-medimurje ${
                      aktivnaRegija === "medimurje" ? "aktivna" : ""
                    }`}
                    d="M315 55 L385 38 L445 65 L465 112 L430 155 L355 150 L310 112 Z"
                    onClick={() => odaberiRegiju("medimurje")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "medimurje")
                    }
                  />

                  <text x="388" y="92" className="naziv-regije">
                    <tspan x="388">Međimurje</tspan>
                    <tspan x="388" dy="18">i Podravina</tspan>
                  </text>

                  {/* HRVATSKO ZAGORJE I PRIGORJE */}
                  <path
                    id="zagorje"
                    role="button"
                    tabIndex="0"
                    aria-label="Hrvatsko zagorje i Prigorje"
                    aria-pressed={aktivnaRegija === "zagorje"}
                    className={`glazbena-regija regija-zagorje ${
                      aktivnaRegija === "zagorje" ? "aktivna" : ""
                    }`}
                    d="M235 120 L310 112 L355 150 L365 215 L315 260 L245 235 L195 180 Z"
                    onClick={() => odaberiRegiju("zagorje")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "zagorje")
                    }
                  />

                  <text x="285" y="174" className="naziv-regije">
                    <tspan x="285">Hrvatsko</tspan>
                    <tspan x="285" dy="18">zagorje i</tspan>
                    <tspan x="285" dy="18">Prigorje</tspan>
                  </text>

                  {/* SREDIŠNJA HRVATSKA */}
                  <path
                    id="sredisnja"
                    role="button"
                    tabIndex="0"
                    aria-label="Središnja Hrvatska"
                    aria-pressed={aktivnaRegija === "sredisnja"}
                    className={`glazbena-regija regija-sredisnja ${
                      aktivnaRegija === "sredisnja" ? "aktivna" : ""
                    }`}
                    d="M355 150 L430 155 L465 112 L520 145 L535 215 L495 275 L425 295 L365 260 L315 260 L365 215 Z"
                    onClick={() => odaberiRegiju("sredisnja")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "sredisnja")
                    }
                  />

                  <text x="433" y="211" className="naziv-regije">
                    <tspan x="433">Središnja</tspan>
                    <tspan x="433" dy="18">Hrvatska</tspan>
                  </text>

                  {/* SLAVONIJA */}
                  <path
                    id="slavonija"
                    role="button"
                    tabIndex="0"
                    aria-label="Slavonija, Baranja i Srijem"
                    aria-pressed={aktivnaRegija === "slavonija"}
                    className={`glazbena-regija regija-slavonija ${
                      aktivnaRegija === "slavonija" ? "aktivna" : ""
                    }`}
                    d="M520 145 L610 112 L690 150 L715 205 L685 260 L625 285 L555 265 L495 275 L535 215 Z"
                    onClick={() => odaberiRegiju("slavonija")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "slavonija")
                    }
                  />

                  <text x="615" y="190" className="naziv-regije">
                    <tspan x="615">Slavonija,</tspan>
                    <tspan x="615" dy="18">Baranja i</tspan>
                    <tspan x="615" dy="18">Srijem</tspan>
                  </text>

                  {/* ISTRA I PRIMORJE */}
                  <path
                    id="istra"
                    role="button"
                    tabIndex="0"
                    aria-label="Istra i Primorje"
                    aria-pressed={aktivnaRegija === "istra"}
                    className={`glazbena-regija regija-istra ${
                      aktivnaRegija === "istra" ? "aktivna" : ""
                    }`}
                    d="M75 245 L125 215 L190 220 L235 255 L220 320 L180 355 L135 340 L95 315 L65 280 Z"
                    onClick={() => odaberiRegiju("istra")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "istra")
                    }
                  />

                  <text x="145" y="277" className="naziv-regije">
                    <tspan x="145">Istra i</tspan>
                    <tspan x="145" dy="18">Primorje</tspan>
                  </text>

                  {/* LIKA I GORSKI KOTAR */}
                  <path
                    id="lika"
                    role="button"
                    tabIndex="0"
                    aria-label="Lika i Gorski kotar"
                    aria-pressed={aktivnaRegija === "lika"}
                    className={`glazbena-regija regija-lika ${
                      aktivnaRegija === "lika" ? "aktivna" : ""
                    }`}
                    d="M220 255 L245 235 L315 260 L365 260 L425 295 L410 365 L365 420 L300 405 L245 365 L180 355 L220 320 Z"
                    onClick={() => odaberiRegiju("lika")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "lika")
                    }
                  />

                  <text x="310" y="325" className="naziv-regije">
                    <tspan x="310">Lika i</tspan>
                    <tspan x="310" dy="18">Gorski kotar</tspan>
                  </text>

                  {/* DALMACIJA */}
                  <path
                    id="dalmacija"
                    role="button"
                    tabIndex="0"
                    aria-label="Dalmacija"
                    aria-pressed={aktivnaRegija === "dalmacija"}
                    className={`glazbena-regija regija-dalmacija ${
                      aktivnaRegija === "dalmacija" ? "aktivna" : ""
                    }`}
                    d="M245 365 L300 405 L365 420 L410 365 L465 395 L500 455 L555 510 L610 565 L650 600 L620 615 L570 585 L520 550 L475 515 L430 485 L390 455 L345 445 L300 425 L265 400 Z"
                    onClick={() => odaberiRegiju("dalmacija")}
                    onKeyDown={(event) =>
                      obradiTipkovnicu(event, "dalmacija")
                    }
                  />

                  <text
                    x="440"
                    y="455"
                    className="naziv-regije naziv-regije-dalmacija"
                  >
                    Dalmacija
                  </text>
                </svg>
              </div>
            </div>

            {/* POPIS REGIJA */}
            <aside className="regije-stupac">
              <div className="regije-izbornik">
                

                <div className="popis-regija">
                  {regije.map((regija) => (
                    <button
                      key={regija.id}
                      type="button"
                      aria-pressed={aktivnaRegija === regija.id}
                      className={`regija-izbornik ${
                        aktivnaRegija === regija.id ? "aktivna" : ""
                      }`}
                      onClick={() => odaberiRegiju(regija.id)}
                    >
                      <span>{regija.naziv}</span>
                      <span className="regija-strelica">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* POZIV NA ODABIR */}
          {!aktivnaRegija && (
            <section className="regionalni-pocetak">
          
              <h2>Svaki kraj ima svoju glazbenu priču.</h2>
              <p>
                Odaberi jednu od sedam regija i otvori priču o njezinoj
                glazbenoj tradiciji.
              </p>
            </section>
          )}
        </div>

        {/* SKOČNI PROZOR S ČLANKOM */}
        {aktivnaRegija && (
          <div
            className="regionalni-modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                zatvoriProzor();
              }
            }}
          >
            <section
              className="regionalni-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="regionalni-modal-naslov"
            >
              <button
                type="button"
                className="regionalni-modal-zatvori"
                onClick={zatvoriProzor}
                aria-label="Zatvori članak"
              >
                ×
              </button>

              {/* UČITAVANJE */}
              {ucitavanje ? (
                <div className="regionalni-status">
                
                  <h2 id="regionalni-modal-naslov">
  Trenutak, otkrivamo glazbenu priču...
</h2>
                </div>
              ) : greska ? (
                /* GREŠKA */
                <div className="regionalni-status">
                  
                  <h2 id="regionalni-modal-naslov">
                    Sadržaj trenutačno nije dostupan
                  </h2>
                  <p>{greska}</p>
                </div>
              ) : objavaRegije ? (
                /* ČLANAK */
                <article className="regionalni-clanak">
                  <header className="regionalni-clanak-zaglavlje">
      

                    <h2
                      id="regionalni-modal-naslov"
                      dangerouslySetInnerHTML={{
                        __html: naslovObjave,
                      }}
                    />
                  </header>

                  <div className="regionalni-clanak-tijelo">
                    {/* WORDPRESS SADRŽAJ: TEKST I FOTOGRAFIJE */}
                    <div
                      className="regionalni-sadrzaj"
                      dangerouslySetInnerHTML={{
                        __html: sadrzajObjave,
                      }}
                    />

                    {/* ISTAKNUTA FOTOGRAFIJA AKO NEMA SLIKE U TEKSTU */}
                    {fotografija && !imaFotografijuUSadrzaju && (
                      <figure className="regionalna-fotografija-okvir regionalna-fotografija-kraj">
                        <img
                          src={fotografija}
                          alt={altFotografije}
                          className="regionalna-fotografija"
                        />
                      </figure>
                    )}
                  </div>
                </article>
              ) : (
                /* NEMA ČLANKA */
                <div className="regionalni-status">
                  
                  <h2 id="regionalni-modal-naslov">
                    {odabranaRegija.naziv}
                  </h2>
                  <p>
                    Sadržaj za ovo područje još nije pronađen u WordPressu.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}
      </section>
    </>
  );
}

export default GlazbenaKarta;
