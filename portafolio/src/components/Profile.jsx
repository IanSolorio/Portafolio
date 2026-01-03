import React from 'react';
import { profileData } from '../data/profiledata';
import miFoto from '../assets/Profile.jpeg'; 
import './Profile.css';

const Profile = () => {
  return (
    <section className="profile">
      <div className="profile-container">
        
        {/* LADO IZQUIERDO: TEXTO DE PRESENTACIÓN */}
        <div className="profile-text">
          <p className="profile-greeting">Hola, soy</p>
          <h1 className="profile-name">{profileData.name}</h1>
          <h2 className="profile-role">{profileData.role}</h2>
          <p className="profile-description">{profileData.about}</p>
          
          <div className="profile-actions">
            <a href="#proyectos" className="btn-main">Ver mis proyectos</a>
            <a href={profileData.social.linkedin} target="_blank" className="btn-sub" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        {/* LADO DERECHO: FOTO CON BORDE CIRCULAR */}
        <div className="profile-visual">
          <div className="profile-image-frame">
            <img src={miFoto} alt={profileData.name} className="profile-img" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Profile;