
import "../styles/uhvati-ritam.css";

function UhvatiRitam() {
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
    </>
  );
}

export default UhvatiRitam;
