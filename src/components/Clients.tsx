export default function Clients() {
  const clients = [
    'Estudio Álvarez & Asociados',
    'Torre Empresarial Centro',
    'Galería Comercial del Sol',
    'Clínica Médica Integral',
    'Coworking Hub',
    'Logística Sur'
  ];

  return (
    <section id="clientes" className="section bg-primary text-white">
      <div className="container">
        <h2 className="section-title text-white">Empresas que confían en nosotros</h2>
        <p className="section-subtitle text-white">
          Brindamos soluciones a diversos sectores comerciales y corporativos.
        </p>
        
        <div className="clients-logo-grid">
          {clients.map((client, idx) => (
            <div key={idx} className="client-logo-placeholder">
              <span>{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
