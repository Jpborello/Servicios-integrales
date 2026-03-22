'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/" className="logo">
          Servicios<span className="text-secondary">Integrales</span>
        </Link>
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link href="#servicios" onClick={() => setIsOpen(false)}>Servicios</Link>
          <Link href="#como-trabajamos" onClick={() => setIsOpen(false)}>Cómo Trabajamos</Link>
          <Link href="#clientes" onClick={() => setIsOpen(false)}>Clientes</Link>
          <Link href="#nosotros" onClick={() => setIsOpen(false)}>Nosotros</Link>
          <Link href="#contacto" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ padding: '8px 16px' }}>Contacto</Link>
        </div>
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
          <span className={isOpen ? 'open' : ''}></span>
          <span className={isOpen ? 'open' : ''}></span>
          <span className={isOpen ? 'open' : ''}></span>
        </button>
      </div>
    </nav>
  );
}
