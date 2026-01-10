import React from 'react';
import './Experiencia.css';

const experienceData = [
  {
    id: 1,
    role: "Desarrollador Web Freelance",
    company: "Taxiturismo Madre de Dios",
    date: "Enero 2025 - Actualidad",
    description: "Diseño y administración integral del portal corporativo para agencia de turismo. Implementación de diseño responsivo, gestión de contenidos (CMS) y optimización de activos gráficos para mejorar el rendimiento web.",
    status: "Activo"
  },
  {
    id: 2,
    role: "Desarrollador Web Freelance",
    company: "Gastronómica 'El Poblano'",
    date: "Marzo 2024 - Julio 2024",
    description: "Desarrollo de plataforma E-commerce SPA. Implementación de arquitectura Serverless con Firebase y React. Gestión de catálogo dinámico y lógica de negocio para gestión de pedidos en línea.",
    status: "Finalizado"
  }
];

const Experiencia = () => {
  return (
    <section className="experience-section" id="experiencia">
      <div className="experience-container">
        
        <h2 className="section-title">Mi Trayectoria</h2>
        
        <div className="timeline">
          {experienceData.map((item) => (
            <div className="timeline-item" key={item.id}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-role">{item.role}</h3>
                <h4 className="timeline-company">
                  {item.company} 
                  {/* Etiqueta opcional para mostrar si el proyecto sigue activo */}
                  {item.status === "Activo" && <span className="status-badge">Actual</span>}
                </h4>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experiencia;