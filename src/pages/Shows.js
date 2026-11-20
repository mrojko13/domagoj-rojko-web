
import { Link } from "react-router-dom";
import "../styles/shows.css";

function Shows() {
  return (
    <>
      <header className="emisije-uvod">
        <div className="container">
          <p className="nadnaslov">
            TELEVIZIJSKI I MEDIJSKI PROJEKTI
          </p>
          <h1>Emisije</h1>
          <p>
            Pregled emisija i projekata u kojima sudjelujem.
          </p>
        </div>
      </header>

      <section className="popis-emisija">
        <div className="container">

          {/* EMISIJA 1 */}
          <div className="emisija-red">
            <div className="row align-items-center g-4">
              <div className="col-12 col-md-5">
                <Link
                  to="/emisije/uhvati-ritam"
                  className="emisija-vizual-link"
                >
                  <div className="emisija-vizual">
                    <img
                      src="/slike/uhvati-ritam.jpg"
                      alt="Uhvati ritam uz Domagoja Rojka"
                      className="img-fluid"
                    />
                  </div>
                </Link>
              </div>

              <div className="col-12 col-md-7">
                <p className="nadnaslov">Z1 TELEVIZIJA</p>
                <h2>
                  <Link
                    to="/emisije/uhvati-ritam"
                    className="emisija-naslov-link"
                  >
                    Uhvati ritam uz Domagoja Rojka
                  </Link>
                </h2>
                <p>
                  Ovdje ćemo predstaviti emisiju i njezin sadržaj.
                </p>
                <Link
                  to="/emisije/uhvati-ritam"
                  className="emisija-link"
                >
                  Saznaj više <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* EMISIJA 2 */}
          <div className="emisija-red">
            <div className="row align-items-center g-4">
              <div className="col-12 col-md-5">
                <Link
                  to="/emisije/glazbena-ordinacija"
                  className="emisija-vizual-link"
                >
                  <div className="emisija-vizual">
                    <img
                      src="/slike/glazbena-ordinacija.jpg"
                      alt="Glazbena Ordinacija"
                      className="img-fluid"
                    />
                  </div>
                </Link>
              </div>

              <div className="col-12 col-md-7">
                <p className="nadnaslov">Z1 TELEVIZIJA</p>
                <h2>
                  <Link
                    to="/emisije/glazbena-ordinacija"
                    className="emisija-naslov-link"
                  >
                    Glazbena Ordinacija
                  </Link>
                </h2>
                <p>
                  Ovdje ćemo predstaviti emisiju i njezin sadržaj.
                </p>
                <Link
                  to="/emisije/glazbena-ordinacija"
                  className="emisija-link"
                >
                  Saznaj više <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* EMISIJA 3 */}
          <div className="emisija-red">
            <div className="row align-items-center g-4">
              <div className="col-12 col-md-5">
                <Link
                  to="/emisije/glazbeni-ringispil"
                  className="emisija-vizual-link"
                >
                  <div className="emisija-vizual">
                    <img
                      src="/slike/glazbeni-ringispil.jpg"
                      alt="Glazbeni ringišpil"
                      className="img-fluid"
                    />
                  </div>
                </Link>
              </div>

              <div className="col-12 col-md-7">
                <p className="nadnaslov">DMC TELEVIZIJA</p>
                <h2>
                  <Link
                    to="/emisije/glazbeni-ringispil"
                    className="emisija-naslov-link"
                  >
                    Glazbeni ringišpil
                  </Link>
                </h2>
                <p>
                  Ovdje ćemo predstaviti emisiju i njezin sadržaj.
                </p>
                <Link
                  to="/emisije/glazbeni-ringispil"
                  className="emisija-link"
                >
                  Saznaj više <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* EMISIJA 4 */}
          <div className="emisija-red">
            <div className="row align-items-center g-4">
              <div className="col-12 col-md-5">
                <Link
                  to="/emisije/zvuci-moga-kraja"
                  className="emisija-vizual-link"
                >
                  <div className="emisija-vizual emisija-vizual-okomita">
                    <img
                      src="/slike/zvuci-moga-kraja.jpg"
                      alt="Zvuci moga kraja"
                      className="img-fluid"
                    />
                  </div>
                </Link>
              </div>

              <div className="col-12 col-md-7">
                <p className="nadnaslov">RADIO BANOVINA</p>
                <h2>
                  <Link
                    to="/emisije/zvuci-moga-kraja"
                    className="emisija-naslov-link"
                  >
                    Zvuci moga kraja
                  </Link>
                </h2>
                <p>
                  Ovdje ćemo predstaviti emisiju i njezin sadržaj.
                </p>
                <Link
                  to="/emisije/zvuci-moga-kraja"
                  className="emisija-link"
                >
                  Saznaj više <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Shows;
