import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const links = [
    { to: "/", label: "Inicio", end: true },
    { to: "/nosotros", label: "Nosotros" },
    { to: "/programas", label: "Programas" },
    { to: "/admisiones", label: "Admisiones" },
    { to: "/contacto", label: "Contacto" }
  ];

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="navbar-inner">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;