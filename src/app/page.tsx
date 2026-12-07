import Link from "next/link";

const sections = [
  {
    number: "01",
    title: "La Biblia",
    description: "Lee y explora los libros de la Sagrada Escritura.",
    href: "/biblia"
  },
  {
    number: "02",
    title: "Lecturas del día",
    description: "Acércate a la Palabra con las lecturas litúrgicas.",
    href: "/lecturas"
  },
  {
    number: "03",
    title: "Oración",
    description: "Encuentra oraciones para acompañar tu día.",
    href: "/oraciones"
  },
  {
    number: "04",
    title: "Mi camino",
    description: "Conserva tus notas, favoritos y progreso de lectura.",
    href: "/mi-camino"
  }
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Camino a casa, inicio">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>CAMINO <i>A CASA</i></span>
        </Link>
        <nav className="topnav" aria-label="Navegación principal">
          <Link href="/biblia">Biblia</Link>
          <Link href="/lecturas">Lecturas</Link>
          <Link href="/oraciones">Oraciones</Link>
          <Link className="nav-action" href="/mi-camino">Mi camino</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span /> UN ESPACIO PARA LA FE DE CADA DÍA</p>
          <h1>Siempre hay un<br /><em>camino de regreso.</em></h1>
          <p className="hero-copy">
            Encuentra un momento de paz en la Palabra de Dios.
            Lee, reflexiona y fortalece tu fe, estés donde estés.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/biblia">Comenzar a leer <span>→</span></Link>
            <Link className="text-link" href="/lecturas">Ver lecturas del día</Link>
          </div>
          <p className="free-note">Una aplicación gratuita. Un camino para todos.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-star">✦</div>
          <div className="art-cross">†</div>
          <div className="art-horizon" />
          <div className="art-caption">FE · ESPERANZA · AMOR</div>
        </div>
      </section>

      <section className="welcome">
        <div>
          <p className="eyebrow dark">TU ESPACIO DE ENCUENTRO</p>
          <h2>Un paso a la vez,<br /><em>más cerca de Dios.</em></h2>
        </div>
        <p className="welcome-copy">
          Dedica unos minutos a la lectura, descubre recursos para orar
          y guarda aquello que ilumina tu vida. Sin prisas y sin costo.
        </p>
      </section>

      <section className="section-grid" aria-label="Secciones principales">
        {sections.map((section) => (
          <Link className="section-card" href={section.href} key={section.number}>
            <span className="card-number">{section.number}</span>
            <span className="card-arrow" aria-hidden="true">↗</span>
            <h3>{section.title}</h3>
            <p>{section.description}</p>
          </Link>
        ))}
      </section>

      <footer className="footer">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>CAMINO <i>A CASA</i></span>
        </Link>
        <p>Gratuita para todos. Las donaciones son voluntarias.</p>
        <span>© {new Date().getFullYear()} Camino a casa</span>
      </footer>
    </main>
  );
}
