import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './Projects.css';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Work</div>
          <h3 className="section-title">Selected <em>projects</em></h3>
          <p className="section-subtitle">
            A mix of full-stack apps, AI integrations, and mobile builds.
            Each card shows the actual problem and how I approached it.
          </p>
        </div>

        {/* Featured — large cards stacked */}
        <div className="projects__featured">
          {featured.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Smaller grid — staggered columns */}
        <div className="projects__grid">
          {rest.map((project, i) => (
            <SmallCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }) {
  const isEven = index % 2 === 0;
  return (
    <div className={`featured-card ${isEven ? '' : 'featured-card--reverse'}`}>
      {/* Left: meta + stack */}
      <div className="featured-card__meta">
        <span className="proj-year">{project.year}</span>
        <span className="tag">{project.category}</span>

        <div className="featured-card__stack">
          {project.techStack.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>

        <div className="featured-card__links">
          {project.github !== '#' ? (
            <a href={project.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github" /> Code
            </a>
          ) : (
            <span className="btn btn-outline" style={{ opacity: 0.6, cursor: 'not-allowed' }} title="Source code is private or not yet published">
              <i className="fas fa-lock" /> Private Code
            </span>
          )}

          {project.demo !== '#' ? (
            <a href={project.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          ) : (
            <span className="btn btn-primary" style={{ opacity: 0.6, cursor: 'not-allowed', backgroundColor: 'transparent', color: 'var(--text-muted)' }} title="Demo is currently offline">
              <i className="fas fa-tools" /> In Development
            </span>
          )}
        </div>
      </div>

      {/* Right: content */}
      <div className="featured-card__content">
        <div className="featured-card__number" aria-hidden="true">
          0{index + 1}
        </div>
        <h3 className="featured-card__title">
          <Link to={`/project/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="featured-card__subtitle">{project.subtitle}</p>

        <div className="featured-card__problem">
          <span className="featured-card__problem-label">Problem</span>
          <p>{project.problem}</p>
        </div>

        <div className="featured-card__arch">
          <span className="featured-card__arch-label">Architecture</span>
          <p>{project.architecture}</p>
        </div>

        <Link to={`/project/${project.id}`} className="featured-card__cta">
          Full breakdown <i className="fas fa-arrow-right" />
        </Link>
      </div>
    </div>
  );
}

function SmallCard({ project, index }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className="small-card"
      style={{ '--card-offset': `${(index % 2) * 28}px` }}
    >
      <div className="small-card__top">
        <span className="small-card__icon">{project.icon}</span>
        <div className="small-card__meta">
          <span className="proj-year">{project.year}</span>
          <span className="tag">{project.category}</span>
        </div>
      </div>

      <h3 className="small-card__title">{project.title}</h3>
      <p className="small-card__problem">{project.problem}</p>

      <div className="small-card__stack">
        {project.techStack.slice(0, 3).map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
        {project.techStack.length > 3 && (
          <span className="tag">+{project.techStack.length - 3}</span>
        )}
      </div>

      <span className="small-card__link">
        View details <i className="fas fa-arrow-right" />
      </span>
    </Link>
  );
}
