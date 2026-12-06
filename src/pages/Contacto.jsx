import contacto from "../assets/img/contacto.svg";
import "./Contacto.css";

function Contacto() {
  function enviarFormulario(event) {
    event.preventDefault();
    alert("Tu mensaje fue registrado. Gracias por contactarnos.");
    event.target.reset();
  }

  return (
    <section className="page-section contact-page">
      <div className="contact-info">
        <h2 className="section-title">Contactanos</h2>
        <img src={contacto} alt="Ilustración de contacto del Colegio Horizonte" />
        <p className="muted">Escribenos y te responderemos en menos de 24 horas habiles.</p>
      </div>
      <form className="contact-form" onSubmit={enviarFormulario}>
        <label htmlFor="nombre">Nombre completo</label>
        <input id="nombre" name="nombre" type="text" required />
        <label htmlFor="correo">Correo electronico</label>
        <input id="correo" name="correo" type="email" required />
        <label htmlFor="asunto">Asunto</label>
        <select id="asunto" name="asunto">
          <option>Informacion general</option>
          <option>Admisiones</option>
          <option>Programas academicos</option>
        </select>
        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows="5" required />
        <button className="button" type="submit">Enviar</button>
      </form>
    </section>
  );
}
export default Contacto;