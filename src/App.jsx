import "./App.css";
import fosaImg from "./assets/fosa.jpg";
import estanqueAguaImg from "./assets/estanque-agua.jpg";
import otrosEstanquesImg from "./assets/otros-estanques.jpg";

function App() {
  const numeroPrincipal = "+56953043491";

  const mensaje = encodeURIComponent(
    "Hola, necesito asesoría en fosas sépticas y estanques de agua en Chile."
  );

  return (
    <div className="app">
      {/* HEADER / MENÚ */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">Fosas & Estanques Chile</div>
          <nav className="nav">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO / INICIO */}
        <section id="inicio" className="hero">
          <div className="hero-inner">
            <div className="hero-card">
              <h1>Fosas sépticas y estanques en Chile</h1>
              <h2>Asesoría comercial por WhatsApp</h2>

              <p>Te ayudamos elegir la mejor solución en:</p>
              <ul>
                <li>Fosas sépticas domiciliarias</li>
                <li>
                  Estanques de agua para uso residencial, agrícola e industrial
                </li>
                <li>Estanques para químicos y acumulación de líquidos</li>
              </ul>

              <p className="hero-text">
                Atención para <strong>todo Chile</strong>. Escríbenos por
                WhatsApp para una cotización rápida.
              </p>

              <div className="buttons">
                <a
                  href={`https://wa.me/${numeroPrincipal}?text=${mensaje}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Contactar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN SERVICIOS */}
   <section id="servicios" className="section">
  <div className="section-inner">
    <h2>Servicios</h2>
    <p>
      ofrecemos asesoría para la selección de productos plásticos relacionados con
      manejo de aguas y líquidos, según el tipo de proyecto y normativa vigente.
    </p>

    <div className="cards">
      <div className="card">
        <img
          src={fosaImg}
          alt="Fosa séptica plástica instalada"
          className="card-image"
        />
        <h3>Fosas sépticas</h3>
        <p>
          Recomendaciones sobre capacidades, tipo de fosa y componentes
          asociados para viviendas, condominios y parcelas.
        </p>
      </div>

      <div className="card">
        <img
          src={estanqueAguaImg}
          alt="Estanque de agua para acumulación"
          className="card-image"
        />
        <h3>Estanques de agua</h3>
        <p>
          Estanques para acumulación de agua potable, riego y uso industrial.
          Asesoría según litros, espacio disponible y uso.
        </p>
      </div>

      <div className="card">
        <img
          src={otrosEstanquesImg}
          alt="Otros estanques y soluciones plásticas"
          className="card-image"
        />
        <h3>Otros estanques y soluciones</h3>
        <p>
          Apoyo en la elección de estanques para químicos, aguas servidas y
          soluciones complementarias (cámaras, tuberías, accesorios).
        </p>
      </div>
    </div>
  </div>
</section>

        {/* CONTACTO */}
        <section id="contacto" className="section section-contact">
          <div className="section-inner">
            <h2>Contacto</h2>
            <p>
              ¿Estás planificando instalar una fosa séptica o un estanque de
              agua? Escríbeme y revisamos tu caso.
            </p>

            <div className="contact-grid">
              <div>
                <h3>Escríbenos por WhatsApp</h3>
                <p>
                  Atención para <strong>todo Chile</strong>. Proyectos
                  residenciales, agrícolas o comerciales.
                </p>
                <div className="buttons">
                  <a
                    href={`https://wa.me/${numeroPrincipal}?text=${mensaje}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Contactar por WhatsApp
                  </a>
                </div>
              </div>

              <div className="contact-extra">
                <h3>Información adicional</h3>
                <ul>
                  <li>Asesoría remota para todo el país.</li>
                  <li>
                    Apoyo en selección de capacidad y tipo de solución.
                  </li>
                  <li>
                    Enlace con distribuidores y puntos de venta según zona.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <strong>Fosas & Estanques Chile</strong>
            <p>
              Asesoría comercial independiente en soluciones plásticas para
              manejo de aguas y líquidos en todo Chile.
            </p>
          </div>

          <div className="footer-contact">
            <p>
              WhatsApp:{" "}
              <a
                href={`https://wa.me/${numeroPrincipal}?text=${mensaje}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {numeroPrincipal}
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} Fosas & Estanques Chile. Todos los
            derechos reservados.
          </small>
        </div>
      </footer>
    </div>
  );
}

export default App;