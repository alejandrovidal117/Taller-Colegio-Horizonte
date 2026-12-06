import historia from "../assets/img/historia.svg";
import "./Nosotros.css";

function Nosotros() {
  return (
    <section className="page-section about-page">
      <div className="about-intro">
        <img src={historia} alt="Ilustración de la historia del Colegio Horizonte" />
        <div>
          <h2 className="section-title">Quienes somos</h2>
          <p className="muted">El Colegio Horizonte nacio en 2001 como una apuesta de la comunidad por una educacion de calidad en el Cauca. Trabajamos para formar estudiantes responsables, criticos y preparados para los retos del futuro.</p>
        </div>
      </div>
      <div className="about-grid">
        <article><h3>Mision</h3><p>Formar personas integras, críticas y competentes que aporten al desarrollo de su region.</p></article>
        <article><h3>Vision</h3><p>En 2030 ser reconocidos como el colegio lider en innovacion educativa del suroccidente colombiano.</p></article>
        <article><h3>Valores</h3><ul><li>Respeto</li><li>Responsabilidad</li><li>Solidaridad</li></ul></article>
      </div>
    </section>
  );
}
export default Nosotros;