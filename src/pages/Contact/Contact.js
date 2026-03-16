import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <main className="contact">
      <section className="contact-header">
        <h1 className="contact-title">Contacto</h1>
        <p className="contact-intro">
          Aberta a oportunidades de estágio, trabalho em equipa e projetos freelance.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-grid">
          {/* Left Column - Contact Info */}
          <div className="contact-info">
            <div className="contact-method">
              <h2 className="contact-method-title">Email</h2>
              <a 
                href="mailto:augustasilva@email.com" 
                className="contact-method-link large"
              >
                augustasilva@email.com
              </a>
            </div>

            <div className="contact-method">
              <h2 className="contact-method-title">Telemóvel</h2>
              <a 
                href="tel:+351912345678" 
                className="contact-method-link"
              >
                +351 912 345 678
              </a>
            </div>

            <div className="contact-method">
              <h2 className="contact-method-title">Redes Sociais</h2>
              <div className="social-links">
                <a 
                  href="https://instagram.com/augustasilva" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  Instagram
                </a>
                <a 
                  href="https://linkedin.com/in/augustasilva" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                  LinkedIn
                </a>
                <a 
                  href="https://behance.net/augustasilva" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>
                  </svg>
                  Behance
                </a>
              </div>
            </div>

            <div className="contact-method">
              <h2 className="contact-method-title">Localização</h2>
              <p className="contact-location">Porto, Portugal</p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="contact-form-wrapper">
            <h2 className="form-title">Enviar mensagem</h2>
            
            {isSubmitted ? (
              <div className="form-success">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <p>Mensagem enviada com sucesso! Entrarei em contacto em breve.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="form-reset-btn"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Nome</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="O seu nome"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="form-textarea"
                    placeholder="A sua mensagem..."
                    rows="5"
                  ></textarea>
                </div>

                <button type="submit" className="form-submit">
                  Enviar mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
