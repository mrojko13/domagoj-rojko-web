
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="glavni-footer">
      <div className="container">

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
            <a
              href="https://front6.edukacija.online/backend/mateja-rojko/politika-privatnosti/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Politika privatnosti
            </a>

            <a
              href="https://front6.edukacija.online/backend/mateja-rojko/kolacici/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Politika kolačića
            </a>

            <a
              href="https://front6.edukacija.online/backend/uvjeti-koristenja/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Uvjeti korištenja
            </a>
          </div>

          <p>© {new Date().getFullYear()}. Sva prava pridržana.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
