'use client';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Nos contactaremos a la brevedad.');
  };

  return (
    <section id="contacto" className="section">
      <div className="container contact-container">
        
        <div className="contact-info">
          <h2 className="section-title text-left">Dejá el mantenimiento en manos profesionales</h2>
          <p className="contact-desc">
            Consultanos por un presupuesto a medida para tu empresa, edificio o local comercial. Nuestro equipo está listo para asesorarte.
          </p>
          <div className="contact-details">
            <p><strong>📍 Área de cobertura:</strong> Capital y Gran Buenos Aires (Ejemplo)</p>
            <p><strong>✉️ Email:</strong> contacto@serviciosintegrales.com</p>
            <p><strong>📞 WhatsApp:</strong> +54 9 11 1234-5678</p>
          </div>
          
          <a 
            href="https://wa.me/5491112345678" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary whatsapp-btn"
          >
            Chatear por WhatsApp
          </a>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Solicitar presupuesto</h3>
            <div className="form-group">
              <label htmlFor="name">Nombre / Empresa</label>
              <input type="text" id="name" required placeholder="Tu nombre o empresa" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input type="tel" id="phone" required placeholder="Tu teléfono de contacto" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensaje (Detalles del servicio)</label>
              <textarea id="message" rows={4} required placeholder="Contanos qué necesitás..."></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full">Enviar consulta</button>
          </form>
        </div>

      </div>
    </section>
  );
}
