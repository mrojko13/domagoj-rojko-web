
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-sadrzaj">
          <div className="footer-o-meni">
            <h3>Domagoj Rojko</h3>
            <p>
              Televizijski i radijski voditelj
              tradicionalne, narodne i zabavne glazbe.
            </p>
          </div>

          <div className="footer-linkovi">
            <h4>Brzi linkovi</h4>
            <a href="/">Početna</a>
            <a href="/o-meni">O meni</a>
            <a href="/emisije">Emisije</a>
            <a href="/blog">Blog</a>
            <a href="/kontakt">Kontakt</a>
          </div>

          <div className="footer-kontakt">
            <h4>Kontakt</h4>
            <p>Za upite i suradnju posjetite kontakt stranicu.</p>
            <a href="/kontakt">Pošaljite upit</a>
          </div>
        </div>

        <div className="footer-dno">
          <p>© {new Date().getFullYear()} Domagoj Rojko. Sva prava pridržana.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
