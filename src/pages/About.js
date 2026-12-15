
import { useEffect, useState } from "react";
import Timeline from "../components/Timeline";
import { Helmet } from "react-helmet-async";
import "../styles/about.css";

const ABOUT_SLIKA =
  "https://front6.edukacija.online/backend/wp-content/uploads/2026/12/domagoj-naslovna2.png";

function About() {
  const [pricaVidljiva, setPricaVidljiva] = useState(false);
  const [zavrsetakVidljiv, setZavrsetakVidljiv] = useState(false);

  useEffect(() => {
    const promatraci = [];

    const pratiSekciju = (selektor, postaviVidljivost, prag = 0.15) => {
      const sekcija = document.querySelector(selektor);

      if (!sekcija) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            postaviVidljivost(true);
            observer.disconnect();
          }
        },
        { threshold: prag }
      );

      observer.observe(sekcija);
      promatraci.push(observer);
    };

    pratiSekciju(".moja-prica-glavna", setPricaVidljiva, 0.12);
    pratiSekciju(".moja-prica-zavrsetak", setZavrsetakVidljiv, 0.15);

    const timeline = document.querySelector(".vremenska-crta");

    if (timeline) {
      const timelineObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            timeline.classList.add("timeline-animacija");
            timelineObserver.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      timelineObserver.observe(timeline);
      promatraci.push(timelineObserver);
    }

    return () => {
      promatraci.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <>

    <Helmet>
        <title>O meni | Domagoj Rojko</title>
        <meta
          name="description"
          content="Upoznajte Domagoja Rojka, televizijskog i radijskog voditelja. Pročitajte njegovu priču o tamburi, narodnoj glazbi, tradiciji i radu iza mikrofona."
        />
        <meta
          property="og:title"
          content="Domagoj Rojko | O meni"
        />
        <meta
          property="og:description"
          content="Upoznajte životni i profesionalni put Domagoja Rojka te ljubav prema tamburi, narodnoj glazbi i hrvatskoj tradiciji."
        />
      </Helmet>
      {/* UVOD */}

      <header className="o-meni-naslov o-meni-animacija">
        <div className="o-meni-hero">
          <div className="o-meni-tekst">
            <h1>
              Domagoj <span>Rojko</span>
            </h1>

            <h2>Televizijski i radijski voditelj</h2>

            <p className="o-meni-uvod">
              Glazba je dio mene, mojih uspomena i priča koje želim
              podijeliti s drugima. Posebno mjesto u mom srcu zauzimaju
              tambura, narodna pjesma i tradicija, vrijednosti koje
              nas povezuju i podsjećaju na to tko smo i odakle dolazimo.
            </p>
          </div>

          <div className="o-meni-fotografija">
            <img
              src={ABOUT_SLIKA}
              alt="Domagoj Rojko"
              loading="eager"
            />
          </div>
        </div>
      </header>

      {/* MOJA PRIČA */}

      <section
        className={`moja-prica moja-prica-glavna ${
          pricaVidljiva ? "moja-prica-animacija" : ""
        }`}
      >
        <div className="container">
          <div className="moja-prica-sadrzaj">
            <div className="moja-prica-naslov">
              <p className="nadnaslov">IZA MIKROFONA I KAMERA</p>
              <h2>Moja priča</h2>
              <span className="naslovna-crta"></span>
            </div>

            <div className="moja-prica-tekst">
              <div className="moja-prica-blok">
                <h3>Od prvih koraka do ljubavi prema radiju</h3>

                <p>
                  Moja ljubav prema glazbi rasla je polako, kroz
                  susrete, iskustva i ljude koji su ostavili trag
                  u mom životu. Posebno mjesto u njoj imaju tambura,
                  narodna pjesma i tradicija – glazba u kojoj se
                  čuvaju uspomene, običaji i priče naših ljudi.
                </p>

                <p>
                  Moj profesionalni put počeo je iza mikrofona,
                  u svijetu tonske tehnike, snimanja i stvaranja
                  radijskog programa. Ondje sam upoznao čaroliju
                  radija – medija koji ne mora imati sliku da bi
                  stvorio najljepše prizore. Dovoljni su glas,
                  dobra pjesma i iskrena priča.
                </p>
              </div>

              <div className="moja-prica-blok">
                <h3>Čovjek koji je obilježio moj put</h3>

                <p>
                  Posebno mjesto u mojoj priči zauzima Drago Rubala.
                  Nije bio samo moj suradnik i kolega, nego i učitelj
                  od kojeg sam mnogo naučio. Kroz zajednički rad,
                  razgovore, emisije i susrete s ljudima još sam
                  snažnije zavolio tamburašku pjesmu i tradiciju
                  koju ona nosi.
                </p>

                <p>
                  Uz njega sam još bolje upoznao vrijednost glazbe
                  koja dolazi iz srca i govori jezikom običnog
                  čovjeka. Naučio sam koliko je važno poštovati
                  izvođače, slušati njihove priče i prepoznati
                  emociju koja stoji iza svake pjesme. Neke se
                  stvari ne mogu naučiti iz knjiga – njih treba
                  doživjeti i ponijeti sa sobom.
                </p>
              </div>

              <div className="moja-prica-blok">
                <h3>Priča koja se nastavlja</h3>

                <p>
                  Prvi voditeljski koraci na Narodnom radiju,
                  u emisijama Narodni vez i Zvuci moga kraja,
                  otvorili su mi vrata jednog posebnog svijeta.
                  Uslijedile su televizijske emisije, novi projekti
                  i brojni susreti s glazbenicima i ljudima koji
                  žive glazbu.
                </p>

                <p>
                  Kroz godine sam imao priliku raditi na projektima
                  poput Rubala Showa, Glazbene ordinacije, emisije
                  Uhvati ritam uz Domagoja Rojka i Glazbenog ringišpila.
                  Posebno mi je drago što se ponovno vraćam emisiji
                  Zvuci moga kraja, ovaj put na Radiju Banovina.
                  Time se na neki način zatvara jedan lijep krug
                  i otvara novo poglavlje iste ljubavi prema glazbi.
                </p>

                <p>
                  Iza svih emisija, kamera i mikrofona uvijek je
                  ista želja – ljudima približiti glazbu koja ima
                  dušu. Vjerujem da tambura nije samo instrument,
                  narodna pjesma nije samo melodija, a tradicija
                  nije nešto što pripada prošlosti. Sve je to dio
                  našeg identiteta i uspomena koje vrijedi sačuvati.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VREMENSKA CRTA */}

      <Timeline />

      {/* ZAVRŠNI DIO */}

      <section
        className={`moja-prica moja-prica-zavrsetak ${
          zavrsetakVidljiv ? "zavrsetak-animacija" : ""
        }`}
      >
        <div className="container">
          <div className="moja-prica-sadrzaj">
            <div className="moja-prica-naslov">
              <p className="nadnaslov">GLAZBA KOJA POVEZUJE</p>
              <h2>Priča se nastavlja</h2>
              <span className="naslovna-crta"></span>
            </div>

            <div className="moja-prica-tekst">
              <p>
                Svaka pjesma nosi neku svoju priču. U nekima
                prepoznajemo djetinjstvo, u drugima ljude koje
                volimo, rodni kraj ili trenutke koje nikada ne
                želimo zaboraviti. Upravo zbog toga vjerujem
                da glazba ima posebnu moć – povezuje generacije,
                čuva uspomene i podsjeća nas na ono što je
                u životu važno.
              </p>

              <p>
                Moj je cilj nastaviti predstavljati takvu
                glazbu, ljude i priče. S poštovanjem prema
                onima koji su me učili, prema izvođačima
                koji stvaraju i publici zbog koje sve ovo
                ima smisla.
              </p>

              <p className="moja-prica-zavrsna-misao">
                Jer ljubav prema glazbi ne mjeri se brojem
                emisija ni godinama provedenima pred
                mikrofonom. Mjeri se osjećajem koji ostaje
                kada pjesma završi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
