import { useState } from 'react';
import { profile } from '../../data/profile.js';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState('');
  const { email, github, linkedin } = profile;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copiado.');
    } catch {
      setStatus('No se pudo copiar. Seleccioná la dirección y copiala a mano.');
    }
  }

  return (
    <section id="contacto" className="section">
      <div className="wrap">
        <h2>Contacto</h2>
        <p className="contact-email">{email}</p>
        <div className="actions">
          <a className="btn btn-solid" href={`mailto:${email}?subject=Contacto desde tu portafolio`}>Enviar email</a>
          <button type="button" className="btn" onClick={copyEmail}>Copiar email</button>
        </div>
        <p role="status">{status}</p>
        <p className="contact-links">
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </p>
      </div>
    </section>
  );
}
