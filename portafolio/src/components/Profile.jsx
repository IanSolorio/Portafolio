import React from 'react';
import { profileData } from '../data/profiledata';
import miFoto from '../assets/Profile.jpeg';
import './Profile.css';

const Profile = () => {
  // CONFIGURACIÓN DE COLORES MANUAL
  // Aquí definimos el "Look de Cine" sin depender de librerías.
  // He elegido un tono Ámbar/Dorado oscuro que da mucha elegancia.

  const colors = {
    vibrant: '#d4af37',      // Dorado clásico (para textos destacados)
    darkVibrant: '#1a1a1a',  // Casi negro (para el borde del gradiente)
    lightVibrant: '#ffebcd', // Blanco almendra (para el brillo detrás de la foto)
  };

  const cinemaBackgroundStyle = {
    // Foco de luz en la parte superior central (at 50% 0%)
    // Empieza azul (#1e3a8a) y se funde hacia el azul casi negro (#020617)
    background: `radial-gradient(circle at 50% 0%, #0C151E 0%, #020617 100%)`,
    backgroundColor: '#020617' // Color de respaldo
  };

  return (
    <section className="profile cinema-theme" style={cinemaBackgroundStyle}>
      <div className="profile-container">

        {/* LADO IZQUIERDO */}
        <div className="profile-text">
          {/* Cambiamos el color del saludo a un azul claro (Cyan) para que combine */}
          <p className="profile-greeting" style={{ color: '#60a5fa' }}>Hola, soy</p>
          <h1 className="profile-name">{profileData.name}</h1>
          <h2 className="profile-role">{profileData.role}</h2>
          <p className="profile-description">{profileData.about}</p>

          <div className="profile-actions">
            <a href="#proyectos" className="btn-main">
              Ver Proyectos
            </a>
            <a href={profileData.social.linkedin} target="_blank" rel="noreferrer" className="btn-sub">
              LinkedIn
            </a>
            <a href="https://github.com/IanSolorio" target="_blank" rel="noreferrer" className="btn-sub">
              GitHub
            </a>
          </div>
        </div>

        {/* LADO DERECHO */}
        <div className="profile-visual">
          <div className="profile-image-frame">
            <img src={miFoto} alt={profileData.name} className="profile-img" />
          </div>

          {/* Luz difusa detrás de la foto (Azulada) */}
          <div
            className="profile-spotlight"
            style={{
              background: `radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)`
            }}
          ></div>
        </div>

      </div>
    </section>
  );
};

export default Profile;