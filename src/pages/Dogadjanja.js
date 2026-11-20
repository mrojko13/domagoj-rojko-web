
import "../styles/dogadjanja.css";

function Dogadjanja() {
  return (
    <>
      <header className="dogadjanja-uvod">
        <div className="container">
          <p className="nadnaslov">SUSRETI I NASTUPI</p>
          <h1>Događanja</h1>
          <p>
            Pratite najave događanja, nastupa i posebnih
            susreta povezanih s mojim profesionalnim radom.
          </p>
        </div>
      </header>

      <section className="dogadjanja-sadrzaj">
        <div className="container">
          <div className="dogadjanja-naslov">
            <p className="nadnaslov">KALENDAR DOGAĐANJA</p>
            <h2>U najavi</h2>
            <p>
              Ovdje ćete moći pronaći datume, lokacije,
              plakate i informacije o ulaznicama za nadolazeća događanja.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Dogadjanja;
