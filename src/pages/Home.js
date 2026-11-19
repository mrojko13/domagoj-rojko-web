
import "../styles/home.css";

function Home() {
  return (
    <>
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

      <main>
        {/* SEKCIJA DOBRODOŠLICE */}
        <section className="dobrodoslica">
          <div className="container">
            <p className="hero-nadnaslov">DOBRO DOŠLI</p>

            <h2>Glazba koja povezuje ljude</h2>

            <p>
              Dobro došli na službenu stranicu Domagoja Rojka.
              Ovdje možete upoznati moj rad, televizijske i radijske
              emisije, glazbene priče, događanja i ljude koji čuvaju
              bogatstvo hrvatske glazbene tradicije.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
