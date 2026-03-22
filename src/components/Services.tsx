import Image from 'next/image';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Limpieza Profesional',
      description: 'Mantenimiento diario o periódico para oficinas, edificios y espacios comerciales, asegurando ambientes impecables e higiénicos.',
      icon: '✨',
      image: '/images/cleaning.png'
    },
    {
      id: 2,
      title: 'Mantenimiento General',
      description: 'Soluciones rápidas y efectivas en electricidad, plomería y reparaciones locativas para la continuidad de tu negocio.',
      icon: '🔧',
      image: '/images/maintenance.png'
    },
    {
      id: 3,
      title: 'Servicio Integral',
      description: 'Unificación de limpieza y mantenimiento. Supervisión centralizada para maximizar la organización y eficiencia operativa.',
      icon: '🏢',
      image: '/images/integral.png'
    }
  ];

  return (
    <section id="servicios" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Nuestros Servicios</h2>
        <p className="section-subtitle">
          Adaptamos nuestras soluciones a las necesidades específicas de tu empresa.
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', width: '100%', height: '220px' }}>
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div style={{ padding: '24px' }}>
                <div className="service-icon" style={{ marginTop: '-40px', background: 'white', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', position: 'relative', zIndex: 10 }}>
                  {service.icon}
                </div>
                <h3 className="service-title" style={{ marginTop: '16px' }}>{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
