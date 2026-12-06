import "./Programas.css";

const programas = [
  { nombre: "Primaria", grados: "Grados 1.º a 5.º", descripcion: "Lectura, matemáticas y exploración del entorno.", color: "primary" },
  { nombre: "Secundaria", grados: "Grados 6.º a 9.º", descripcion: "Ciencias, inglés y pensamiento computacional.", color: "secondary" },
  { nombre: "Media técnica", grados: "Grados 10.º y 11.º", descripcion: "Desarrollo de software, en articulación con el SENA.", color: "technical" }
];

function Programas() {
  return (
    <section className="page-section">
      <h2 className="section-title">Nuestros programas</h2>
      <div className="program-grid">
        {programas.map((programa) => (
          <article className="program-card" key={programa.nombre}>
            <div className={`program-banner ${programa.color}`}><span>{programa.nombre}</span></div>
            <div className="program-info">
              <h3>{programa.nombre}</h3>
              <strong>{programa.grados}</strong>
              <p>{programa.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Programas;