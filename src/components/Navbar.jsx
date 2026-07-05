import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { company } from "../data/siteData";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    ["Home", "#home"],
    ["Products", "#products"],
    ["Quality", "#quality"],
    ["Process", "#process"],
    ["Gallery", "#gallery"],
    ["Quote", "#quote"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="navLogo">
        <img src={company.logo} alt={company.name} />
      </a>

      <nav className={open ? "navLinks active" : "navLinks"}>
        {navItems.map(([name, link]) => (
          <a key={name} href={link} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>

      <a className="navCall" href={`tel:+91${company.phone}`}>
        <Phone size={18} />
        +91 {company.phone}
      </a>

      <button className="menuBtn" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export default Navbar;