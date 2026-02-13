import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-bar">
      <div className="nav-container">
        <div className="nav-logo">Forever Us ❤</div>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          {[
            ["home", "Home"],
            ["about", "About Us"],
            ["gallery", "Memories"],
            ["reasons", "Why I Love You"],
            ["timeline", "Our Story"],
            ["message", "Love Letter"],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={`menu-toggle ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </div>
      </div>
    </nav>
  );
}
