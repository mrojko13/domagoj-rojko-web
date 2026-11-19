
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="glavniIzbornik"
          aria-expanded={menuOpen}
          aria-label="Otvori izbornik"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
          id="glavniIzbornik"
        >
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className="nav-link"
                onClick={closeMenu}
              >
                POČETNA
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/o-meni" className="nav-link" onClick={closeMenu}>
                O MENI
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/emisije" className="nav-link" onClick={closeMenu}>
                EMISIJE
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/karta" className="nav-link" onClick={closeMenu}>
                GLAZBENA KARTA
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/galerija" className="nav-link" onClick={closeMenu}>
                GALERIJA
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/blog" className="nav-link" onClick={closeMenu}>
                BLOG
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/dogadjanja" className="nav-link" onClick={closeMenu}>
                DOGAĐANJA
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/kontakt" className="nav-link" onClick={closeMenu}>
                KONTAKT
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
