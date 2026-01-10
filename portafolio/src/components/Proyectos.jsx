import React from 'react';
import './Proyectos.css';

// Importación de imágenes
import imgPoblano from '../assets/Proyects/ElPoblano.png';
import imgLeishmaniasis from '../assets/Proyects/Leishmaniasis.png';
import imgNumrush from '../assets/Proyects/Numrush.png';
import imgTaxiturismo from '../assets/Proyects/Taxiturismo.png';

const projectsData = [
  {
    id: 1,
    title: "E-Commerce 'El Poblano'",
    image: imgPoblano,
    description: "Plataforma SPA con catálogo en tiempo real y carrito dinámico.",
    tech: ["React", "Vite", "Firebase"],
    githubLink: "https://github.com/IanSolorio/ElPoblano.git", 
    demoLink: "https://iansolorio.github.io/ElPoblano/"
  },
  {
    id: 2,
    title: "Portal 'TaxiTurismo'",
    image: imgTaxiturismo,
    description: "Sitio corporativo con diseño responsivo y optimización SEO.",
    tech: ["WordPress", "SEO", "CMS"],
    // Eliminamos githubLink aquí para que no se renderice el botón
    demoLink: "https://taxiturismomadrededios.com/"
  },
  {
    id: 3,
    title: "App 'NumRush'",
    image: imgNumrush,
    description: "Videojuego nativo para Android. Contribución en la lógica de persistencia de datos.",
    tech: ["Kotlin", "Android SDK", "Room DB"],
    githubLink: "https://github.com/tu-usuario/NumRush", // Ajustar link real
    demoLink: null 
  },
  {
    id: 4,
    title: "IA - Leishmaniasis",
    image: imgLeishmaniasis,
    description: "Modelo Deep Learning para diagnóstico médico automatizado.",
    tech: ["Python", "PyTorch", "Pandas"],
    githubLink: "https://github.com/IanSolorio/ArticleLeishmaniasis",
    demoLink: null
  }
];

const Proyectos = () => {
  return (
    <section className="projects-section" id="proyectos">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Mis Proyectos</h2>
          <p className="section-subtitle">Impacto visual y soluciones tecnológicas escalables.</p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-img" />
                <div className="project-overlay"></div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech-stack">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {/* Renderiza "Código" solo si githubLink existe */}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="link-github">
                      Código
                    </a>
                  )}
                  
                  {/* Renderiza "Demo" solo si demoLink existe */}
                  {project.demoLink && (
                    <a href={project.demoLink} target="_blank" rel="noreferrer" className="link-demo">
                      {project.tech.includes("WordPress") ? "Visitar Sitio ↗" : "Demo ↗"}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Proyectos;