export default function ProjectCard({ title, status, problem, contribution, stack }) {
  return (
    <article className="project">
      <h3>{title}</h3>
      <p>Trabajo académico en equipo{status && ` · ${status}`}</p>
      <p>{problem}</p>
      {contribution && <p><strong>Mi aporte:</strong> {contribution}</p>}
      <ul className="tags">
        {stack.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <p>Repositorio privado.</p>
    </article>
  );
}