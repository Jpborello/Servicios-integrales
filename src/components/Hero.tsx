import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Soluciones integrales de <span className="text-secondary">limpieza y mantenimiento</span>
          </h1>
          <p className="hero-subtitle">
            Garantizamos confianza, profesionalismo y eficiencia. Orientado a empresas, oficinas, edificios y espacios comerciales.
          </p>
          <div className="hero-buttons">
            <Link href="#contacto" className="btn btn-primary">
              Solicitar presupuesto
            </Link>
            <Link href="#servicios" className="btn btn-outline">
              Ver servicios
            </Link>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-container" style={{ position: 'relative', width: '100%', height: '500px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
            <Image 
              src="/images/hero.png" 
              alt="Mantenimiento y limpieza corporativa" 
              fill 
              style={{ objectFit: 'cover' }} 
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
