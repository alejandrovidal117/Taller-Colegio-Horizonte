import { Link } from "react-router-dom";
import "./Inicio.css";

function Inicio() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-shape" />
        <div className="hero-content">
          <h2>Bienvenidos al Colegio Horizonte</h2>
          <p>Mas de 25 años formando niños y jovenes con valores, ciencia y tecnologia.</p>
          <Link className="button" to="/admisiones">Inscríbete ahora</Link>
        </div>
      </section>
      <section className="home-reasons">
        <h2 className="section-title">¿Porque elegirnos?</h2>
        <div className="reason-grid">
          <article className="reason-card"><h3>Docentes calificados</h3><p>Profesores con formacion de posgrado y actualizacion constante.</p></article>
          <article className="reason-card"><h3>Laboratorios modernos</h3><p>Salas de sistemas, robotica y ciencias naturales.</p></article>
          <article className="reason-card"><h3>Formacion integral</h3><p>Arte, deporte y convivencia como parte del dia a dia.</p></article>
        </div>
      </section>
    </>
  );
}
export default Inicio;