
import { useState } from 'react';
import {
  FiMenu,
  FiX,
  FiCode
} from 'react-icons/fi';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-navy fixed-top">
      <div className="container">

        {/* BRAND LOGO */}
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#home"
          onClick={closeMenu}
        >
          <FiCode size={27} className="text-highlight" />

          <span className="fw-bold">
            SAMSON <span className="text-highlight">PETERS</span>
          </span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX size={25} /> : <FiMenu size={25} />}
        </button>

        {/* NAVIGATION LINKS */}
        <div
          className={`collapse navbar-collapse ${
            menuOpen ? 'show' : ''
          }`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            {navLinks.map((link) => (
              <li className="nav-item" key={link.name}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-2">
              <a
                className="btn btn-primary-custom"
                href="#contact"
                onClick={closeMenu}
              >
                Hire Me
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
