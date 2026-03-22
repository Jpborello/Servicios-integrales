import Image from 'next/image';

export default function Gallery() {
  const images = [
    { id: 1, title: 'Oficinas impecables', file: 'Oficinas impecables.jpeg' },
    { id: 2, title: 'Mantenimiento Preventivo', file: 'MANTENIMIENTO_PREVENTIVO.jpeg' },
    { id: 3, title: 'Espacios corporativos', file: 'Espacios_corporativos.jpeg' },
    { id: 4, title: 'Atención al detalle', file: 'Atención al detalle.jpeg' },
    { id: 5, title: 'Mantenimiento General', file: 'Mantenimiento General.jpeg' },
    { id: 6, title: 'Áreas comunes', file: 'Áreas comunes.jpeg' }
  ];

  return (
    <section id="galeria" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Nuestra Experiencia</h2>
        <p className="section-subtitle">
          Resultados comprobables. Transformamos y mantenemos espacios profesionales.
        </p>

        <div className="gallery-grid">
          {images.map((img) => (
            <div key={img.id} className="gallery-item">
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                <Image 
                  src={`/images/${img.file}`} 
                  alt={img.title} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div className="gallery-overlay" style={{ zIndex: 10 }}>
                <span className="gallery-title">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
