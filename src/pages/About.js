
import { Link } from "react-router-dom";
import Timeline from "../components/Timeline";

import "../styles/about.css";

const ABOUT_SLIKA =
  "https://front6.edukacija.online/backend/wp-content/uploads/2026/12/domagoj-naslovna2.png";

function About() {
  return (
    <>
      {/* UVOD */}

      <header className="o-meni-naslov">
        <div className="o-meni-hero">
          <div className="o-meni-tekst">
            <p className="nadnaslov">MOJ PROFESIONALNI PUT</p>

            <h1>
              Domagoj <span>Rojko</span>
            </h1>

            
<h2>
  Televizijski i radijski voditelj
</h2>

<p className="o-meni-uvod">
  Glazba je dio mene, mojih uspomena i priča koje želim
  podijeliti s drugima. Posebno mjesto u mom srcu zauzimaju
  tambura, narodna pjesma i tradicija – vrijednosti koje
  nas povezuju i podsjećaju na to tko smo i odakle dolazimo.
</p>


            <Link to="/emisije" className="o-meni-gumb">
              Upoznajte moje emisije
            </Link>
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

      <section className="moja-prica">
        <div className="container">
          <div className="moja-prica-sadrzaj">

            <div className="moja-prica-naslov">
              <p className="nadnaslov">IZA MIKROFONA I KAMERA</p>
              <h2>Moja priča</h2>
              <span className="naslovna-crta"></span>
            </div>

            <div className="moja-prica-tekst">
              <p>
                Postoje ljubavi koje ne nastaju preko noći.
                Rastu polako, kroz susrete, iskustva, ljude i
                trenutke koji nam zauvijek ostanu urezani u
                sjećanje. Moja ljubav prema glazbi upravo je
                takva. Posebno mjesto u njoj imaju tambura,
                narodna pjesma i tradicija – glazba u kojoj
                se čuvaju uspomene, običaji, emocije i priče
                naših ljudi.
              </p>

              <p>
                Moj put prema radiju i televiziji počeo je
                iza mikrofona, u svijetu tonske tehnike,
                snimanja i stvaranja radijskog programa.
                Tamo sam upoznao čaroliju radija – medija
                koji ne mora imati sliku da bi stvorio
                najljepše prizore. Dovoljni su glas,
                dobra pjesma i iskrena priča.
              </p>

              <p>
                Posebno mjesto na tom putu zauzima Drago
                Rubala. Čovjek koji nije bio samo moj
                suradnik i kolega, nego i učitelj od kojeg
                sam mnogo naučio. Upravo kroz zajednički
                rad, razgovore, emisije i susrete s ljudima
                još sam snažnije zavolio glazbu, tamburašku
                pjesmu i tradiciju koju ona nosi.
              </p>

              <p>
                Drago mi je približio vrijednost glazbe
                koja dolazi iz srca i govori jezikom običnog
                čovjeka. Naučio me koliko je važno poštovati
                izvođače, slušati njihove priče i razumjeti
                emociju koja stoji iza svake pjesme.
                Neke se stvari ne mogu naučiti iz knjiga –
                njih čovjek mora doživjeti, osjetiti i
                ponijeti sa sobom.
              </p>

              <p>
                Prvi voditeljski koraci na Narodnom radiju
                u emisijama Narodni vez i Zvuci moga kraja
                otvorili su mi vrata jednog posebnog svijeta.
                Uslijedile su televizijske emisije, novi
                projekti i brojni susreti s glazbenicima,
                izvođačima i ljudima koji žive glazbu.
                Svaki od tih susreta ostavio je svoj trag
                i dao mi novu potvrdu da sam na pravom putu.
              </p>

              <p>
                Kroz godine sam imao priliku raditi na
                različitim radijskim i televizijskim
                projektima, od Rubala Showa i Glazbene
                ordinacije do emisija Uhvati ritam uz
                Domagoja Rojka i Glazbeni ringišpil.
                Posebno mi je drago što se nakon toliko
                godina ponovno vraćam emisiji Zvuci moga
                kraja, ovaj put na Radiju Banovina.
                Na neki način, time se zatvara jedan
                lijep krug – od prvih voditeljskih
                iskustava do novog poglavlja iste
                ljubavi prema glazbi.
              </p>

              <p>
                Ipak, iza svih emisija, kamera, mikrofona
                i televizijskih studija uvijek je ista
                želja: ljudima približiti glazbu koja
                ima dušu. Vjerujem da tambura nije samo
                instrument, da narodna pjesma nije samo
                melodija i da tradicija nije nešto što
                pripada prošlosti. Sve je to dio našeg
                identiteta, naših obitelji i uspomena
                koje vrijedi sačuvati.
              </p>

              <p>
                Zato i danas, bez obzira na to jesam li
                pred radijskim mikrofonom ili televizijskom
                kamerom, želim raditi isto – slušati,
                razgovarati, predstavljati ljude i
                prenositi emociju koju glazba nosi.
                Jer najljepše priče nisu uvijek one
                koje se samo ispričaju. Najljepše su
                one koje se osjete.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VREMENSKA CRTA */}

      <Timeline />

      {/* ZAVRŠNI DIO */}

      <section className="moja-prica">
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
                prepoznajemo djetinjstvo, u drugima ljude
                koje volimo, rodni kraj ili trenutke koje
                nikada ne želimo zaboraviti. Upravo zbog
                toga vjerujem da glazba ima posebnu moć –
                povezuje generacije, čuva uspomene i
                podsjeća nas na ono što je u životu važno.
              </p>

              <p>
                Moj je cilj nastaviti predstavljati takvu
                glazbu, ljude i priče. S poštovanjem prema
                onima koji su me učili, prema izvođačima
                koji stvaraju i publici zbog koje sve ovo
                ima smisla.
              </p>

              <p>
                Jer ljubav prema glazbi ne mjeri se brojem
                emisija ni godinama provedenima pred
                mikrofonom. Mjeri se osjećajem koji ostaje
                kada pjesma završi.
              </p>

              <Link to="/emisije" className="o-meni-gumb">
                Pogledajte moje emisije
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
