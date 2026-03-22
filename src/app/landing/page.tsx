import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Contact from '@/components/Contact';

export default function LandingPage() {
  return (
    <>
      {/* For a landing page, we use a specialized, simpler structure focused on conversion */}
      <header className="navbar" style={{ position: 'static' }}>
        <div className="container nav-container" style={{ justifyContent: 'center' }}>
          <div className="logo text-center">
            Servicios<span className="text-secondary">Integrales</span>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Services />
        <section className="section bg-primary text-white text-center">
          <div className="container">
            <h2 className="section-title text-white">No deje la imagen de su empresa al azar</h2>
            <p className="section-subtitle text-white">Un ambiente limpio y organizado aumenta la productividad y confianza de sus clientes.</p>
            <a href="#contacto" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '16px 32px' }}>
              Solicitar Cotización Inmediata
            </a>
          </div>
        </section>
        <Contact />
      </main>

      <footer className="footer bg-primary text-white text-center" style={{ padding: '32px 0' }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Servicios Integrales. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
