import logo from "../assets/img/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <img className="header-logo" src={logo} alt="Logo del Colegio Horizonte" />
        <div>
          <h1>Colegio Horizonte</h1>
          <p>Educamos para transformar el futuro</p>
        </div>
      </div>
    </header>
  );
}

export default Header;