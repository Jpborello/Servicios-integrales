export default function HowWeWork() {
  const steps = [
    {
      number: '01',
      title: 'Evaluación del espacio',
      description: 'Visitamos sus instalaciones para entender las necesidades específicas de limpieza y mantenimiento.'
    },
    {
      number: '02',
      title: 'Planificación',
      description: 'Diseñamos un cronograma y seleccionamos nuestro equipo de profesionales y herramientas.'
    },
    {
      number: '03',
      title: 'Ejecución',
      description: 'Llevamos a cabo los servicios contratados con altos estándares de calidad y seguridad.'
    },
    {
      number: '04',
      title: 'Seguimiento',
      description: 'Supervisión constante para garantizar la mejora continua y satisfacción del cliente.'
    }
  ];

  return (
    <section id="como-trabajamos" className="section">
      <div className="container">
        <h2 className="section-title">Cómo Trabajamos</h2>
        <p className="section-subtitle">
          Un proceso claro y transparente para garantizar resultados profesionales en cada visita.
        </p>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
