import { profile } from '../../data/profile.js';
import './Hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="hero wrap">
      <h1>{profile.name}</h1>
      <p className="hero-role">{profile.role}</p>
      <p className="hero-focus">{profile.focus}</p>
            <div className="actions">
                <a className="btn btn-solid" href="#proyectos">Ver proyectos</a>
                <a className="btn" href="#contacto">Contactarme</a>
            </div>
    </section>
  );
}