import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  const currentIndex = projects.findIndex((p) => p.id === id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  if (!project) {
    return (
      <div className="pd-not-found">
        <div className="container">
          <h2>Project not found.</h2>
          <Link to="/" className="btn btn-outline">← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail">
      {/* Header */}
      <div className="pd-header">
        <div className="container pd-header__inner">
          <Link to="/" className="pd-back">
            <i className="fas fa-arrow-left" /> All projects
          </Link>

          <div className="pd-header__meta">
            <span className="tag">{project.category}</span>
            <span className="pd-year">{project.year}</span>
          </div>

          <h1 className="pd-title">{project.title}</h1>
          <p className="pd-subtitle">{project.subtitle}</p>

          <div className="pd-header__actions">
            {project.github !== '#' ? (
              <a href={project.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github" /> Source code
              </a>
            ) : (
              <span className="btn btn-outline" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                <i className="fas fa-lock" /> Private Repo
              </span>
            )}

            {project.demo !== '#' ? (
              <a href={project.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Live demo
              </a>
            ) : (
              <span className="btn btn-primary" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                <i className="fas fa-tools" /> Offline
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="h-rule" />

      {/* Body */}
      <div className="container pd-body">
        <div className="pd-grid">
          {/* Main */}
          <div className="pd-main">
            {/* Problem */}
            {project.problem && (
              <div className="pd-block">
                <div className="pd-block__label">Problem</div>
                <p className="pd-block__text">{project.problem}</p>
              </div>
            )}

            {/* Architecture */}
            {project.architecture && (
              <div className="pd-block">
                <div className="pd-block__label">Architecture</div>
                <p className="pd-block__text">{project.architecture}</p>
              </div>
            )}

            {/* Overview */}
            <div className="pd-block">
              <div className="pd-block__label">Overview</div>
              <p className="pd-block__text">{project.description}</p>
            </div>

            {/* Features */}
            <div className="pd-block">
              <div className="pd-block__label">Features</div>
              <ul className="pd-features">
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="pd-sidebar">
            <div className="pd-sidebar__card">
              <div className="pd-sidebar__label">Stack</div>
              <div className="pd-stack">
                {project.techStack.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="pd-sidebar__card">
              <div className="pd-sidebar__label">Technical highlights</div>
              <ul className="pd-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="pd-sidebar__card">
              <div className="pd-sidebar__label">Links</div>
              <div className="pd-links">
                {project.github !== '#' ? (
                  <a href={project.github} className="pd-link" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github" /> GitHub repo
                    <i className="fas fa-arrow-up-right-from-square pd-link__ext" />
                  </a>
                ) : (
                  <span className="pd-link" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                    <i className="fas fa-lock" /> Code is private
                  </span>
                )}

                {project.demo !== '#' ? (
                  <a href={project.demo} className="pd-link" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-globe" /> Live demo
                    <i className="fas fa-arrow-up-right-from-square pd-link__ext" />
                  </a>
                ) : (
                  <span className="pd-link" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                    <i className="fas fa-tools" /> Demo unavailable
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Project navigation */}
        <div className="h-rule" style={{ marginTop: 64, marginBottom: 0 }} />
        <div className="pd-nav">
          {prevProject ? (
            <Link to={`/project/${prevProject.id}`} className="pd-nav__btn pd-nav__btn--prev">
              <i className="fas fa-arrow-left" />
              <div>
                <div className="pd-nav__label">Previous</div>
                <div className="pd-nav__name">{prevProject.title}</div>
              </div>
            </Link>
          ) : <div />}

          {nextProject ? (
            <Link to={`/project/${nextProject.id}`} className="pd-nav__btn pd-nav__btn--next">
              <div>
                <div className="pd-nav__label">Next</div>
                <div className="pd-nav__name">{nextProject.title}</div>
              </div>
              <i className="fas fa-arrow-right" />
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
