import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer bg-primary text-white">
      <div className="container footer-container">
        <div className="footer-col">
          <h3 className="footer-logo">Servicios Integrales</h3>
          <p className="footer-desc">Soluciones profesionales de limpieza y mantenimiento para espacios corporativos y comerciales.</p>
        </div>
        
        <div className="footer-col">
          <h4>Enlaces rápidos</h4>
          <ul className="footer-links">
            <li><Link href="#servicios">Servicios</Link></li>
            <li><Link href="#como-trabajamos">Cómo trabajamos</Link></li>
            <li><Link href="#nosotros">Sobre Nosotros</Link></li>
            <li><Link href="#contacto">Contacto</Link></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Contacto</h4>
          <ul className="footer-links">
            <li>contacto@serviciosintegrales.com</li>
            <li>+54 9 11 1234-5678</li>
            <li>Atención Lunes a Viernes de 8 a 18hs</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} Servicios Integrales. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
