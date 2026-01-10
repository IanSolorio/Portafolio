import React from 'react';
import './Skills.css';

const skillsData = [
  {
    id: 1,
    category: "Frontend Development",
    items: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: "Vite", icon: "vite" },
      { name: "JavaScript", icon: "javascript" },
      { name: "CSS3", icon: "css3" }, // Nombre correcto para Simple Icons
      { name: "HTML5", icon: "html5" }
    ]
  },
  {
    id: 2,
    category: "Backend & IA",
    items: [
      { name: "Spring Boot", icon: "springboot" },
      { name: "Python", icon: "python" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "Java", icon: "java" }, // Usamos openjdk o oracle para el icono de Java
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" }
    ]
  },
  {
    id: 3,
    category: "Herramientas",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Firebase", icon: "firebase" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Postman", icon: "postman" },
      { name: "Linux", icon: "linux" }
    ]
  }
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="section-header">
          <h2 className="section-title">Mis Habilidades Técnicas</h2>
          <p className="section-subtitle">Tecnologías y herramientas que utilizo para crear soluciones.</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill) => (
            <div className="skill-card" key={skill.id}>
              <div className="skill-header">
                <h3 className="skill-category">{skill.category}</h3>
              </div>

              <div className="skill-list">
                {skill.items.map((item, index) => (
                  <div className="skill-item" key={index}>
                    <img
                      src={`https://cdn.simpleicons.org/${item.icon}`}
                      alt={item.name}
                      className="tech-icon"
                      // Si SimpleIcons falla, usamos DevIcon como respaldo confiable
                      onError={(e) => {
                        e.target.onerror = null; // Previene bucles infinitos
                        e.target.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${item.icon}/${item.icon}-original.svg`;
                      }}
                    />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;