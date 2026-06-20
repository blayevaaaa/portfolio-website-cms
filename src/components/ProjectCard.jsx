import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectCard({ project, onClick, featured = false }) {
  const revealRef = useScrollReveal();

  return (
    <article
      ref={revealRef}
      className={`project-card scroll-reveal ${featured ? 'project-card--featured' : ''}`}
    >
      <button type="button" className="project-card__trigger" onClick={() => onClick?.(project)}>
        <div className="project-card__image-wrap">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="project-card__image"
          />
        </div>
        <div className="project-card__body">
          <span className="project-card__category">{project.category}</span>
          <h3 className="project-card__title">{project.title}</h3>
          {!featured && <p className="project-card__desc">{project.description}</p>}
        </div>
      </button>
    </article>
  );
}

export function ProjectCardLink({ project }) {
  return (
    <article className="project-card project-card--link">
      <Link to="/projects" className="project-card__trigger">
        <div className="project-card__image-wrap">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="project-card__image"
          />
        </div>
        <div className="project-card__body">
          <span className="project-card__category">{project.category}</span>
          <h3 className="project-card__title">{project.title}</h3>
        </div>
      </Link>
    </article>
  );
}
