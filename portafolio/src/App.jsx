import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Profile from './components/Profile';
import Proyectos from './components/Proyectos';
import Experiencia from './components/Experiencia';
import Skills from './components/Skills';
import Contacto from './components/Contacto';
import Navbar from './components/Navbar';
function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Profile />
      <div className="section-separator">
        <span className="separator-text">Experiencia</span>
        <div className="arrow-down">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 13l5 5 5-5M12 6v12" />
          </svg>
        </div>
      </div>
      <Experiencia />
      <div className="section-separator">
        <span className="separator-text">Proyectos</span>
        <div className="arrow-down">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 13l5 5 5-5M12 6v12" />
          </svg>
        </div>
      </div>
      <Proyectos />
      <div className="section-separator">
        <span className="separator-text">Skills</span>
        <div className="arrow-down">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 13l5 5 5-5M12 6v12" />
          </svg>
        </div>
      </div>
      <Skills />
      <Contacto />
    </div>
  );
}
export default App
