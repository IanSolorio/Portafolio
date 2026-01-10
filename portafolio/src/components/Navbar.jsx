import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Función para abrir/cerrar menú en móvil
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Función para cerrar el menú cuando damos click a un enlace (UX)
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* LOGO O NOMBRE */}
        <a href="#profile" className="navbar-logo" onClick={closeMenu}>
          Ian<span className="dot">.dev</span>
        </a>

        {/* ICONO HAMBURGUESA (Solo visible en móvil) */}
        <div className="menu-icon" onClick={toggleMenu}>
          {/* Si está abierto muestra una X, si no, las 3 rayas */}
          <div className={isOpen ? "hamburger open" : "hamburger"}></div>
        </div>

        {/* ENLACES DE NAVEGACIÓN */}
        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <a href="#profile" className="nav-link" onClick={closeMenu}>Inicio</a>
          </li>
          <li className="nav-item">
            <a href="#experiencia" className="nav-link" onClick={closeMenu}>Experiencia</a>
          </li>
          <li className="nav-item">
            <a href="#proyectos" className="nav-link" onClick={closeMenu}>Proyectos</a>
          </li>
          <li className="nav-item">
            <a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a>
          </li>
          <li className="nav-item">
            <a href="#contacto" className="nav-link-btn" onClick={closeMenu}>Contacto</a>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;