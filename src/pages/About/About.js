import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const skills = [
    'Editorial',
    'Cartaz',
    'Identidade Visual',
    'Motion',
    'Publicidade',
  ];

  return (
    <main className="about">
      <section className="about-header">
        <h1 className="about-title">Augusta Silva</h1>
        <p className="about-role">Designer gráfica</p>
      </section>

      <section className="about-content">
        <div className="about-grid">
          {/* Left Column - Main Info */}
          <div className="about-main">
            <div className="about-intro">
              <p>
                Designer com experiência no desenvolvimento de projetos criativos, 
                colaboração em equipa e adaptação a diferentes desafios. Procuro 
                integrar uma equipa onde possa aprender e crescer, explorando a 
                minha criatividade em respostas a necessidades reais.
              </p>
              <p>
                Com formação em Design Gráfico e Multimédia, desenvolvi projetos 
                que vão desde o design editorial e identidade visual até à 
                publicidade e design de interação. Acredito que o bom design 
                comunica com clareza e cria conexões significativas.
              </p>
            </div>

            <div className="about-section">
              <h2 className="about-section-title">Áreas de Trabalho</h2>
              <ul className="skills-list">
                {skills.map((skill, index) => (
                  <li key={index} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>

            <div className="about-section">
              <h2 className="about-section-title">Experiência & Formação</h2>
              <div className="experience-list">
                <div className="experience-item">
                  <span className="experience-year">2025</span>
                  <div className="experience-content">
                    <h3>Despertar Gondomar</h3>
                    <p>Projeto Freelance – Design editorial para campanha eleitoral</p>
                  </div>
                </div>
                <div className="experience-item">
                  <span className="experience-year">2022–2025</span>
                  <div className="experience-content">
                    <h3>Licenciatura em Design Gráfico e Multimédia</h3>
                    <p>ESMAD – Escola Superior de Media Artes e Design</p>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/" className="about-cta">
              Ver projetos →
            </Link>
          </div>

          {/* Right Column - Contact Info */}
          <div className="about-sidebar">
            <div className="contact-block">
              <h2 className="contact-block-title">Localização</h2>
              <p>Porto, Portugal</p>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">Email</h2>
              <a href="mailto:augustasilva@email.com" className="contact-link">
                augustasilva@email.com
              </a>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">Telemóvel</h2>
              <a href="tel:+351912345678" className="contact-link">
                +351 912 345 678
              </a>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">Instagram</h2>
              <a 
                href="https://instagram.com/augustasilva" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-link"
              >
                @augustasilva
              </a>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">LinkedIn</h2>
              <a 
                href="https://linkedin.com/in/augustasilva" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-link"
              >
                Augusta Silva
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
