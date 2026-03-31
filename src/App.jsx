import React, { useState } from "react";

// 🔥 SUBÍ TUS IMÁGENES A src/assets CON ESTOS NOMBRES
import trabajo1 from "./assets/trabajo1.jpg";
import trabajo2 from "./assets/trabajo2.jpg";
import trabajo3 from "./assets/trabajo3.jpg";

function App() {
  const whatsappNumber = "50577850739";
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  // CAMBIÁ ESTE LINK POR TU VIDEO
  const videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ";

  const categorias = [
    "Todas",
    "Plantas y flores",
    "Adornos",
    "Servicios de mantenimiento",
    "Instalación",
  ];

  const productos = [
    {
      id: 1,
      nombre: "Palmera Areca",
      categoria: "Plantas y flores",
      precio: "C$1,300",
      imagen:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      nombre: "Orquídea Decorativa",
      categoria: "Plantas y flores",
      precio: "C$850",
      imagen:
        "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      nombre: "Maceta Decorativa",
      categoria: "Adornos",
      precio: "C$700",
      imagen:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      nombre: "Piedra Decorativa",
      categoria: "Adornos",
      precio: "C$500",
      imagen:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 5,
      nombre: "Mantenimiento de Jardín",
      categoria: "Servicios de mantenimiento",
      precio: "Cotizar",
      imagen:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 6,
      nombre: "Instalación de Césped",
      categoria: "Instalación",
      precio: "Cotizar",
      imagen:
        "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const trabajos = [
    { id: 1, titulo: "Trabajo realizado 1", imagen: trabajo1 },
    { id: 2, titulo: "Trabajo realizado 2", imagen: trabajo2 },
    { id: 3, titulo: "Trabajo realizado 3", imagen: trabajo3 },
  ];

  const productosFiltrados =
    categoriaActiva === "Todas"
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  const crearLink = (nombre) => {
    const mensaje = `Hola, quiero cotizar: ${nombre}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <div style={styles.app}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <h1 style={styles.logo}>🌿 El Conserje</h1>
            <p style={styles.headerText}>
              Jardinería • Adornos • Mantenimiento • Instalación
            </p>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            style={styles.headerWhatsapp}
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* INICIO */}
      <section style={styles.section}>
        <div style={styles.boxPrincipal}>
          <h2 style={styles.titleLarge}>Bienvenidos a El Conserje</h2>
          <p style={styles.paragraphLarge}>
            En El Conserje transformamos espacios verdes con responsabilidad,
            estética y compromiso. Ofrecemos plantas, flores, adornos,
            mantenimiento e instalación para hogares, residenciales y empresas,
            brindando soluciones prácticas y una atención personalizada.
          </p>

          <div style={styles.buttonRow}>
            <a href="#catalogo" style={styles.btnVerde}>
              Ver catálogo
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              style={styles.btnAmarillo}
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* TRABAJOS REALIZADOS */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Trabajos realizados</h2>
          <p style={styles.paragraphDark}>
            Aquí mostramos algunos trabajos realizados por El Conserje. Esta
            sección ayuda a que el cliente vea desde el inicio resultados
            reales, estilos de presentación y la calidad del servicio.
          </p>

          <div style={styles.gridTrabajos}>
            {trabajos.map((t) => (
              <div key={t.id} style={styles.cardTrabajo}>
                <div style={styles.imgWrapTrabajo}>
                  <img src={t.imagen} alt={t.titulo} style={styles.imgTrabajo} />
                </div>
                <div style={styles.textTrabajo}>{t.titulo}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Quiénes somos</h2>
          <p style={styles.paragraphDark}>
            Somos un equipo comprometido con el mantenimiento, embellecimiento e
            instalación de áreas verdes. Nos enfocamos en ofrecer soluciones
            prácticas, estéticas y responsables, cuidando cada detalle para que
            los espacios luzcan agradables, ordenados y con vida.
          </p>
        </div>
      </section>

      {/* VISIÓN */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Visión</h2>
          <p style={styles.paragraphDark}>
            Ser una empresa referente en jardinería y mantenimiento,
            distinguiéndonos por la calidad del servicio, la puntualidad, la
            presentación y la confianza que transmitimos a cada cliente.
          </p>
        </div>
      </section>

      {/* VALORES */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Valores</h2>
          <p style={styles.paragraphDark}>
            Trabajamos con responsabilidad, honradez, puntualidad, atención
            personalizada y mejora continua, buscando siempre dar un resultado
            que el cliente pueda valorar y recomendar.
          </p>
        </div>
      </section>

      {/* VIDEO */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Video de presentación</h2>
          <p style={styles.paragraphDark}>
            En esta sección podés mostrar tus trabajos, antes y después,
            mantenimiento de jardines, instalación de césped y resultados
            finales.
          </p>

          <div style={styles.videoWrap}>
            <iframe
              src={videoUrl}
              title="Video de presentación"
              style={styles.iframe}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Categorías</h2>

          <div style={styles.categoryRow}>
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                style={{
                  ...styles.categoryButton,
                  backgroundColor:
                    categoriaActiva === cat ? "#1b5e20" : "#fdd835",
                  color: categoriaActiva === cat ? "#ffffff" : "#1b5e20",
                  border:
                    categoriaActiva === cat
                      ? "2px solid #1b5e20"
                      : "2px solid #e0b800",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" style={styles.section}>
        <div style={styles.boxWhite}>
          <h2 style={styles.titleGreen}>Productos y servicios</h2>

          <div style={styles.gridProductos}>
            {productosFiltrados.map((p) => (
              <div key={p.id} style={styles.cardProducto}>
                <div style={styles.imgWrapProducto}>
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    style={styles.imgProducto}
                  />
                </div>

                <div style={styles.productBody}>
                  <div style={styles.badgeCategoria}>{p.categoria}</div>
                  <h3 style={styles.productName}>{p.nombre}</h3>
                  <div style={styles.productPrice}>{p.precio}</div>

                  <a
                    href={crearLink(p.nombre)}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.btnProducto}
                  >
                    Consultar
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTÓN FLOTANTE */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        style={styles.floatWhatsapp}
      >
        💬
      </a>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <h3 style={styles.footerTitle}>El Conserje</h3>
          <p style={styles.footerText}>
            Plantas y flores • Adornos • Mantenimiento • Instalación
          </p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    background: "#0f3d2e",
    color: "white",
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
  },

  header: {
    background: "linear-gradient(90deg, #14532d, #1b5e20, #fdd835)",
    padding: "28px 18px",
  },

  headerInner: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },

  logo: {
    margin: 0,
    fontSize: 42,
  },

  headerText: {
    marginTop: 10,
    marginBottom: 0,
    fontSize: 20,
  },

  headerWhatsapp: {
    background: "#fdd835",
    color: "#1b5e20",
    padding: "14px 18px",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: 18,
  },

  section: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "24px 18px",
  },

  boxPrincipal: {
    background: "white",
    borderRadius: 22,
    padding: 28,
    border: "2px solid #fdd835",
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
    color: "#1f2937",
  },

  boxWhite: {
    background: "white",
    borderRadius: 22,
    padding: 28,
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
    color: "#1f2937",
  },

  titleLarge: {
    marginTop: 0,
    color: "#1b5e20",
    fontSize: 38,
  },

  titleGreen: {
    marginTop: 0,
    color: "#1b5e20",
    fontSize: 34,
  },

  paragraphLarge: {
    fontSize: 20,
    lineHeight: 1.8,
  },

  paragraphDark: {
    fontSize: 19,
    lineHeight: 1.8,
    color: "#374151",
  },

  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 14,
    marginTop: 20,
  },

  btnVerde: {
    background: "#1b5e20",
    color: "white",
    padding: "14px 20px",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: 18,
  },

  btnAmarillo: {
    background: "#fdd835",
    color: "#1b5e20",
    padding: "14px 20px",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: 18,
  },

  gridTrabajos: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 22,
    marginTop: 20,
  },

  cardTrabajo: {
    borderRadius: 18,
    overflow: "hidden",
    background: "#1b5e20",
    color: "white",
  },

  imgWrapTrabajo: {
    width: "100%",
    height: 300,
    background: "#eef2f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },

  imgTrabajo: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
  },

  textTrabajo: {
    padding: 14,
    fontWeight: "bold",
    fontSize: 20,
  },

  videoWrap: {
    position: "relative",
    width: "100%",
    paddingTop: "56.25%",
    borderRadius: 16,
    overflow: "hidden",
    marginTop: 18,
  },

  iframe: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    border: 0,
  },

  categoryRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    marginTop: 10,
  },

  categoryButton: {
    padding: "12px 16px",
    borderRadius: 999,
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 17,
  },

  gridProductos: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 22,
    marginTop: 18,
  },

  cardProducto: {
    border: "1px solid #ddd",
    borderRadius: 18,
    overflow: "hidden",
    background: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  imgWrapProducto: {
    width: "100%",
    height: 280,
    background: "#f4f6f8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },

  imgProducto: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
  },

  productBody: {
    padding: 18,
  },

  badgeCategoria: {
    display: "inline-block",
    background: "#fdd835",
    color: "#1b5e20",
    padding: "8px 12px",
    borderRadius: 999,
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 12,
    border: "1px solid #e0b800",
  },

  productName: {
    marginTop: 0,
    marginBottom: 10,
    fontSize: 24,
    color: "#1f2937",
  },

  productPrice: {
    color: "#1b5e20",
    fontWeight: "bold",
    fontSize: 22,
    marginBottom: 16,
  },

  btnProducto: {
    background: "#1b5e20",
    color: "white",
    padding: "12px 16px",
    borderRadius: 10,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: 17,
    display: "inline-block",
  },

  floatWhatsapp: {
    position: "fixed",
    bottom: 20,
    right: 20,
    background: "#25D366",
    color: "white",
    width: 62,
    height: 62,
    borderRadius: "50%",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
  },

  footer: {
    background: "#1b5e20",
    color: "white",
    padding: "26px 18px",
    marginTop: 20,
    borderTop: "4px solid #fdd835",
  },

  footerInner: {
    maxWidth: 1200,
    margin: "0 auto",
  },

  footerTitle: {
    marginTop: 0,
    fontSize: 26,
  },

  footerText: {
    marginBottom: 0,
    fontSize: 18,
  },
};

export default App;