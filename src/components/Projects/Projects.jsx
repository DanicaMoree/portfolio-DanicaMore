import { projects } from '../../data/profile.js';
import ProjectCard from './ProjectCard.jsx';
import './Projects.css';

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="wrap">
        <h2>Proyectos</h2>
        <div className="projects">
          {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
}