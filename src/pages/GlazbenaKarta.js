
import { useState, useEffect } from "react";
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

  useEffect(() => {
    async function dohvatiObjave() {
      try {
        setUcitavanje(true);
        setGreska("");

        // Pronalazimo WordPress kategoriju
        const kategorijeResponse = await fetch(
          `${API_URL}/categories?slug=${kategorijaSlug}`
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

        // Dohvaćamo objave iz te kategorije, zajedno s fotografijama
        const objaveResponse = await fetch(
          `${API_URL}/posts?categories=${kategorijaId}&_embed&per_page=100`
        );

        if (!objaveResponse.ok) {
          throw new Error("Nije moguće dohvatiti regionalne objave.");
        }

        const podaci = await objaveResponse.json();

        setObjave(podaci);
      } catch (error) {
        console.error("Greška pri dohvaćanju Glazbene karte:", error);
        setGreska(error.message);
      } finally {
        setUcitavanje(false);
      }
    }

    dohvatiObjave();
  }, []);

  function odaberiRegiju(id) {
    setAktivnaRegija((trenutnaRegija) =>
      trenutnaRegija === id ? null : id
    );
  }

  const odabranaRegija = regije.find(
    (regija) => regija.id === aktivnaRegija
  );

  const objavaRegije = objave.find(
    (post) => prepoznajRegiju(post) === aktivnaRegija
  );

  const fotografija =
    objavaRegije?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const altFotografije =
    objavaRegije?._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
    odabranaRegija?.naziv ||
    "";

  const naslovObjave = objavaRegije?.title?.rendered || "";

  // Uklanjamo ponovljeni glavni naslov iz sadržaja objave
  const sadrzajObjave = objavaRegije?.content?.rendered
    ? objavaRegije.content.rendered.replace(
        /<h1\b[^>]*>[\s\S]*?<\/h1>/i,
        ""
      )
    : "";

  return (
    <>
      <header className="glazbena-hrvatska-uvod">
        <div className="container">
          <p className="nadnaslov">ISTRAŽI GLAZBENU TRADICIJU</p>
          <h1>Glazbena karta Hrvatska</h1>
          <p>
            Odaberi područje na karti ili u popisu i saznaj više o
            njegovoj glazbenoj baštini i instrumentima.
          </p>
        </div>
      </header>

      <section className="karta-hrvatske">
        <div className="container">
          <div className="row g-4 align-items-start">

            {/* LIJEVI PANEL S WORDPRESS SADRŽAJEM */}
            <div className="col-lg-3">
              <div
                id="opisPodrucja"
                className={`opis-podrucja ${
                  odabranaRegija ? "vidljivo" : ""
                }`}
              >
                {ucitavanje ? (
                  <>
                    <p className="nadnaslov">GLAZBENA BAŠTINA</p>
                    <h2>Učitavanje...</h2>
                    <p>Dohvaćamo sadržaj iz WordPressa.</p>
                  </>
                ) : greska ? (
                  <>
                    <p className="nadnaslov">GLAZBENA BAŠTINA</p>
                    <h2>Trenutačno nedostupno</h2>
                    <p>{greska}</p>
                  </>
                ) : odabranaRegija ? (
                  objavaRegije ? (
                    <>
                      <p className="nadnaslov">GLAZBENA BAŠTINA</p>

                      <h2
                        dangerouslySetInnerHTML={{
                          __html: naslovObjave,
                        }}
                      />

                      {fotografija && (
                        <img
                          src={fotografija}
                          alt={altFotografije}
                          className="regionalna-fotografija"
                        />
                      )}

                      <div
                        className="regionalni-sadrzaj"
                        dangerouslySetInnerHTML={{
                          __html: sadrzajObjave,
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <p className="nadnaslov">GLAZBENA BAŠTINA</p>
                      <h2>{odabranaRegija.naziv}</h2>
                      <p>
                        Sadržaj za ovo područje još nije pronađen
                        u WordPressu.
                      </p>
                    </>
                  )
                ) : (
                  <>
                    <p className="nadnaslov">GLAZBENA BAŠTINA</p>
                    <h2>Odaberi područje</h2>
                    <p>
                      Klikni na jedno od područja na karti ili
                      odaberi regiju s popisa.
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* SREDIŠNJA SVG KARTA */}
            <div className="col-lg-6">
              <div className="karta-velika-okvir">
                <svg
                  id="glazbenaKarta"
                  className="glazbena-svg"
                  viewBox="0 0 760 640"
                  role="group"
                  aria-label="Interaktivna glazbena karta Hrvatske"
                >
                  <g className="glazbene-note">
                    <text x="60" y="100">♫</text>
                    <text x="655" y="365">♪</text>
                    <text x="90" y="500">♫</text>
                    <text x="570" y="65">♪</text>
                  </g>

                  <path
                    id="medimurje"
                    className={`glazbena-regija regija-medimurje ${
                      aktivnaRegija === "medimurje" ? "aktivna" : ""
                    }`}
                    d="M315 55 L385 38 L445 65 L465 112 L430 155 L355 150 L310 112 Z"
                    onClick={() => odaberiRegiju("medimurje")}
                  />
                  <text x="388" y="92" className="naziv-regije">
                    <tspan x="388">Međimurje</tspan>
                    <tspan x="388" dy="18">i Podravina</tspan>
                  </text>

                  <path
                    id="zagorje"
                    className={`glazbena-regija regija-zagorje ${
                      aktivnaRegija === "zagorje" ? "aktivna" : ""
                    }`}
                    d="M235 120 L310 112 L355 150 L365 215 L315 260 L245 235 L195 180 Z"
                    onClick={() => odaberiRegiju("zagorje")}
                  />
                  <text x="285" y="174" className="naziv-regije">
                    <tspan x="285">Hrvatsko</tspan>
                    <tspan x="285" dy="18">zagorje i</tspan>
                    <tspan x="285" dy="18">Prigorje</tspan>
                  </text>

                  <path
                    id="sredisnja"
                    className={`glazbena-regija regija-sredisnja ${
                      aktivnaRegija === "sredisnja" ? "aktivna" : ""
                    }`}
                    d="M355 150 L430 155 L465 112 L520 145 L535 215 L495 275 L425 295 L365 260 L315 260 L365 215 Z"
                    onClick={() => odaberiRegiju("sredisnja")}
                  />
                  <text x="433" y="211" className="naziv-regije">
                    <tspan x="433">Središnja</tspan>
                    <tspan x="433" dy="18">Hrvatska</tspan>
                  </text>

                  <path
                    id="slavonija"
                    className={`glazbena-regija regija-slavonija ${
                      aktivnaRegija === "slavonija" ? "aktivna" : ""
                    }`}
                    d="M520 145 L610 112 L690 150 L715 205 L685 260 L625 285 L555 265 L495 275 L535 215 Z"
                    onClick={() => odaberiRegiju("slavonija")}
                  />
                  <text x="615" y="190" className="naziv-regije">
                    <tspan x="615">Slavonija,</tspan>
                    <tspan x="615" dy="18">Baranja i</tspan>
                    <tspan x="615" dy="18">Srijem</tspan>
                  </text>

                  <path
                    id="istra"
                    className={`glazbena-regija regija-istra ${
                      aktivnaRegija === "istra" ? "aktivna" : ""
                    }`}
                    d="M75 245 L125 215 L190 220 L235 255 L220 320 L180 355 L135 340 L95 315 L65 280 Z"
                    onClick={() => odaberiRegiju("istra")}
                  />
                  <text x="145" y="277" className="naziv-regije">
                    <tspan x="145">Istra i</tspan>
                    <tspan x="145" dy="18">Primorje</tspan>
                  </text>

                  <path
                    id="lika"
                    className={`glazbena-regija regija-lika ${
                      aktivnaRegija === "lika" ? "aktivna" : ""
                    }`}
                    d="M220 255 L245 235 L315 260 L365 260 L425 295 L410 365 L365 420 L300 405 L245 365 L180 355 L220 320 Z"
                    onClick={() => odaberiRegiju("lika")}
                  />
                  <text x="310" y="325" className="naziv-regije">
                    <tspan x="310">Lika i</tspan>
                    <tspan x="310" dy="18">Gorski kotar</tspan>
                  </text>

                  <path
                    id="dalmacija"
                    className={`glazbena-regija regija-dalmacija ${
                      aktivnaRegija === "dalmacija" ? "aktivna" : ""
                    }`}
                    d="M245 365 L300 405 L365 420 L410 365 L465 395 L500 455 L555 510 L610 565 L650 600 L620 615 L570 585 L520 550 L475 515 L430 485 L390 455 L345 445 L300 425 L265 400 Z"
                    onClick={() => odaberiRegiju("dalmacija")}
                  />
                  <text x="440" y="465" className="naziv-regije">
                    Dalmacija
                  </text>
                </svg>
              </div>
            </div>

            {/* DESNI POPIS REGIJA */}
            <div className="col-lg-3">
              <div className="regije-izbornik">
                <h2>Odaberi regiju</h2>

                {regije.map((regija) => (
                  <button
                    key={regija.id}
                    type="button"
                    className={`regija-izbornik ${
                      aktivnaRegija === regija.id ? "aktivna" : ""
                    }`}
                    onClick={() => odaberiRegiju(regija.id)}
                  >
                    {regija.naziv}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default GlazbenaKarta;
