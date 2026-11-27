import { useState } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

const links = [
  { label: "About", id: "about" },
  { label: "Interiors", id: "interiors" },
  { label: "Services", id: "services" },
  { label: "Clients", id: "clients" },
  { label: "Leadership", id: "leadership" },
];

const Navbar = () => {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (item) => {
    setActive(item);
    setMenuOpen(false); // close mobile menu after a link is tapped
  };

  return (
    <header className="navbar">
      <a href="#hero" className="nav-logo">
        <img src="/images/logo.png" alt="Logo" />
      </a>

      <nav
        className={`nav-menu ${menuOpen ? "active" : ""}`}
        onMouseLeave={() => setActive("About")}
      >
        {links.map(({ label, id }) => (
          <a
            key={label}
            href={`#${id}`}
            className="nav-item"
            onMouseEnter={() => setActive(label)}
            onClick={() => handleLinkClick(label)}
          >
            {active === label && (
              <motion.div
                layoutId="wave-pill"
                className="hover-pill"
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 32,
                  mass: 0.8,
                }}
              />
            )}

            <span>{label}</span>
          </a>
        ))}

        <button className="contact-btn contact-btn-mobile">Contact us</button>
      </nav>

      <button className="contact-btn contact-btn-desktop">Contact us</button>

      <button
        className={`nav-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
};

export default Navbar;