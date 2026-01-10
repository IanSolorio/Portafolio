import React from 'react';
import { profileData } from '../data/profiledata'; // Asumo que aquí tienes tus links
import './Contacto.css';

const Contacto = () => {
  return (
    <section className="contact-section" id="contacto">
      <div className="contact-container">
        
        {/* Texto de invitación */}
        <h2 className="contact-title">¿Hablamos?</h2>
        <p className="contact-text">
          Actualmente estoy buscando oportunidades para realizar mis **Prácticas Preprofesionales**. 
          Si tienes una vacante o un proyecto interesante, ¡me encantaría escucharte!
        </p>

        {/* Botones de Acción Directa */}
        <div className="contact-actions">
          <a href={`mailto:iansoloriop@gmail.com`} className="btn-contact primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            Envíame un Correo
          </a>
          
          <a href={profileData.social.linkedin} target="_blank" rel="noreferrer" className="btn-contact secondary">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            LinkedIn
          </a>
        </div>

        {/* Footer pequeño integrado */}
        <div className="footer-copyright">
          <p>Diseñado y Desarrollado por <strong>Ian Solorio</strong></p>
          <p className="footer-location">Madre de Dios, Perú 🇵🇪</p>
        </div>

      </div>
    </section>
  );
};

export default Contacto;