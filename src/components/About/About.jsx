import { profile } from '../../data/profile.js';
import './About.css';

export default function About() {
  const { summary, interests, skills, education, github, linkedin, cv } = profile;

  return (
    <section id="sobre-mi" className="section">
      <div className="wrap">
        <h2>Sobre mí</h2>
        <div className="about-grid">
          <div>
            <p>{summary}</p>
            <p>{interests}</p>
            <h3>Formación</h3>
            <ul>{education.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="actions">
              <a className="btn" href={github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {cv ? (
                <a className="btn btn-solid" href={cv} download>Descargar CV</a>
              ) : (
                <span>CV próximamente</span>
              )}
            </div>
          </div>
          <dl className="skills">
            {Object.entries(skills).map(([area, items]) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd><ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}