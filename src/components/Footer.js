
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="glavni-footer">
      <div className="container">
        <p className="footer-naslov">
          Pratimo se na društvenim mrežama:
        </p>

        <div className="footer-mreze">
          <a
            href="https://www.facebook.com/profile.php?id=61586498910299"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="bi bi-facebook"></i>
          </a>

          <a
            href="https://www.youtube.com/@uhvati-ritam"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <i className="bi bi-youtube"></i>
          </a>
        </div>

        <div className="footer-dno">
          <div className="footer-pravne-poveznice">
            <a href="/pravne-informacije/privatnost">
              Politika privatnosti
            </a>

            <a href="/pravne-informacije/kolacici">
              Politika kolačića
            </a>

            <a href="/pravne-informacije/uvjeti-koristenja">
              Uvjeti korištenja
            </a>
          </div>

          <p>© 2026. Sva prava pridržana.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
