
import { Link } from "react-router-dom";
import "../styles/home.css";
import { Helmet } from "react-helmet";

function Home() {
  return (
    <>
    <Helmet>
        <title>Domagoj Rojko | Početna</title>
        <meta
          name="description"
          content="Osobni portfolio Domagoja Rojka. Pogledajte moje projekte, vještine i iskustvo."
        />
      </Helmet>

      {/* UVODNA HERO SEKCIJA */}
      <header className="hero-naslovna">

        <div className="hero-sadrzaj">
          <h1>Domagoj Rojko</h1>

          <p className="hero-podnaslov">
            Televizijski i radijski voditelj
            <br />
            tradicionalne, narodne i zabavne glazbe.
          </p>

          <a href="/o-meni" className="hero-gumb">
            Upoznajmo se
          </a>
        </div>

        <div className="hero-fotografija">
          <img
            src="/slike/domagoj-naslovna.jpg"
            alt="Domagoj Rojko"
          />
        </div>

      </header>

        {/* SEKCIJA DOBRODOŠLICE */}
        
<section className="dobrodoslica">
  <div className="container">
    <p className="hero-nadnaslov">DOBRO DOŠLI</p>

    <h2>
      Glazba koja <span>povezuje ljude.</span>
    </h2>

    <p className="dobrodoslica-tekst">
      Dobro došli na službenu stranicu Domagoja Rojka.
      Ovdje možete upoznati moj rad, televizijske i radijske
      emisije, glazbene priče, događanja i ljude koji čuvaju
      bogatstvo hrvatske glazbene tradicije.
    </p>
  </div>
</section>

{/* SEKCIJA EMISIJA */}
<section className="emisije-naslovnica">
  <div className="container">
    <p className="emisije-nadnaslov">MOJ RAD</p>

    <h2>Emisije koje povezujemo glazbom</h2>

    <div className="emisije-grid">
      <article className="emisija-kartica">
        <img src="/slike/uhvati-ritam.jpg" alt="Uhvati ritam" />
        <div className="emisija-info">
          <h3>Uhvati ritam</h3>
          <a href="/emisije/uhvati-ritam">Saznaj više</a>
        </div>
      </article>

      <article className="emisija-kartica">
        <img src="/slike/glazbena-ordinacija.jpg" alt="Glazbena Ordinacija" />
        <div className="emisija-info">
          <h3>Glazbena Ordinacija</h3>
          <a href="/emisije/glazbena-ordinacija">Saznaj više</a>
        </div>
      </article>

      <article className="emisija-kartica">
        <img src="/slike/glazbeni-ringispil.jpg" alt="Glazbeni ringišpil" />
        <div className="emisija-info">
          <h3>Glazbeni ringišpil</h3>
          <a href="/emisije/glazbeni-ringispil">Saznaj više</a>
        </div>
      </article>

      <article className="emisija-kartica">
        <img src="/slike/zvuci-moga-kraja.jpg" alt="Zvuci moga kraja" />
        <div className="emisija-info">
          <h3>Zvuci moga kraja</h3>
          <a href="/emisije/zvuci-moga-kraja">Saznaj više</a>
        </div>
      </article>
    </div>
  </div>
</section>

{/* SEKCIJA NOVOSTI */}
<section className="novosti-naslovnica">
  <div className="container">
    <p className="novosti-nadnaslov">OSTANIMO POVEZANI</p>

    <h2>Novosti i događanja</h2>

    <p className="novosti-opis">
      Pratite aktualnosti, glazbene susrete i događanja
      koja donose nove priče iz svijeta glazbe.
    </p>

    <div className="novosti-sadrzaj">
      <div className="novosti-glavna">
        <div className="novosti-slika">
          <img
            src="/slike/domagoj-naslovna.jpg"
            alt="Domagoj Rojko na glazbenom događanju"
          />
        </div>

        <div className="novosti-tekst">
          <span>AKTUALNOSTI</span>
          <h3>Glazba koja okuplja i povezuje</h3>
          <p>
            Upoznajte novosti, nastupe i događanja
            iz svijeta tradicionalne i zabavne glazbe.
          </p>
          <a href="/blog">Pročitaj više</a>
        </div>
      </div>

      <div className="novosti-desna">
        <h3>Pratite moj rad</h3>
        <p>
          Otkrijte nove emisije, zanimljive susrete
          i nadolazeća događanja.
        </p>
        <a href="/dogadjanja">Sva događanja</a>
      </div>
    </div>
  </div>
</section>

{/* KONTAKTNA FORMA */}
<section className="kontakt-poziv">
  <div className="container">
    <p>IMATE PITANJE ILI PRIJEDLOG?</p>

    <h2>
      Povežimo se kroz
      <span> glazbu i priče.</span>
    </h2>

    <Link to="/kontakt" className="kontakt-gumb">
  Kontaktirajte me
</Link>
  </div>
</section>

    </>
  );
}

export default Home;
