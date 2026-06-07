import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          Portfolio
        </NavLink>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end className="navbar-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" className="navbar-link" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/project" className="navbar-link" onClick={closeMenu}>
            Project
          </NavLink>
          <NavLink to="/contact" className="navbar-link" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
