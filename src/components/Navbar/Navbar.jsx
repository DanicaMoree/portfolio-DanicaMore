import { profile } from '../../data/profile.js';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="wrap" aria-label="Principal">
        <a href="#inicio" className="navbar-name">{profile.name}</a>
        <ul>
          <li><a href="#sobre-mi">Sobre mí</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
}
