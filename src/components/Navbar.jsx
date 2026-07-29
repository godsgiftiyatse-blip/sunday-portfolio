import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {
          current = section.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItem = (id, label) => (
    <li>
      <a
        href={`#${id}`}
        onClick={closeMenu}
        className={active === id ? "active" : ""}
      >
        {label}
      </a>
    </li>
  );

  return (
    <nav className="navbar">
      <div className="container nav-container">

        <a href="#home" className="logo" onClick={closeMenu}>
          Sunday Ekuvero
        </a>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItem("home", "Home")}
          {navItem("about", "About")}
          {navItem("services", "Services")}
          {navItem("projects", "Projects")}
          {navItem("skills", "Skills")}
          {navItem("contact", "Contact")}
        </ul>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;