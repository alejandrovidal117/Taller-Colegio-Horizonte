import admisiones from "../assets/img/admisiones.svg";
import "./Admisiones.css";

function Admisiones() {
  return (
    <section className="page-section">
      <div className="admission-intro">
        <img src={admisiones} alt="Ilustración de admisiones 2027" />
        <div>
          <h2 className="section-title">Proceso de admisión 2027</h2>
          <ol className="steps">
            <li>Diligencia el formulario de preinscripción.</li>
            <li>Entrega los documentos en secretaría.</li>
            <li>Asiste a la entrevista el estudiante y el acudiente.</li>
            <li>Recibe la respuesta y formaliza la matrícula.</li>
          </ol>
        </div>
      </div>
      <h2 className="section-title">Documentos requeridos</h2>
      <div className="table-wrap">
        <table className="documents-table">
          <thead><tr><th>Documento</th><th>Observación</th></tr></thead>
          <tbody>
            <tr><td>Registro civil o tarjeta de identidad</td><td>Copia legible</td></tr>
            <tr><td>Certificado de notas</td><td>Último año cursado</td></tr>
            <tr><td>Paz y salvo</td><td>Del colegio anterior</td></tr>
            <tr><td>Fotos 3x4</td><td>Fondo blanco, 2 unidades</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
export default Admisiones;