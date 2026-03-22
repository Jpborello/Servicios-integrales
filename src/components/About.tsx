import Image from 'next/image';

export default function About() {
  return (
    <section id="nosotros" className="section">
      <div className="container about-container">
        <div className="about-image">
          <div className="about-image-placeholder" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image 
              src="/images/logo.jpeg" 
              alt="Logo de Servicios Integrales" 
              fill 
              style={{ objectFit: 'contain', padding: '1rem' }} 
            />
          </div>
        </div>
        <div className="about-content">
          <h2 className="section-title text-left">Sobre Nosotros</h2>
          <p className="about-text">
            Somos una empresa con años de experiencia dedicados a brindar soluciones de <strong>limpieza y mantenimiento integral</strong>. 
            Nuestro enfoque se basa en la organización operativa, la calidad de nuestros insumos y la capacitación constante de nuestro personal.
          </p>
          <p className="about-text">
            Entendemos que la imagen de su empresa es fundamental. Por eso, ofrecemos una atención personalizada, 
            adaptándonos a los horarios y exigencias de cada cliente, garantizando espacios seguros, limpios y completamente funcionales.
          </p>
          <ul className="about-list">
            <li>✓ Experiencia comprobable</li>
            <li>✓ Organización estricta</li>
            <li>✓ Enfoque en calidad</li>
            <li>✓ Atención personalizada para cada empresa</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
