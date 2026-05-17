import './Education.css';

const educationData = [
  {
    id: 1,
    institution: 'UBIT — University of Karachi',
    degree: 'BS Software Engineering & Artificial Intelligence',
    duration: 'Dec 2025 – 2029',
    status: 'Current',
    description:
      'Undergraduate programme covering core CS theory alongside AI/ML — algorithms, data structures, machine learning fundamentals, computer vision, and software architecture.',
    highlights: ['Algorithms & Data Structures', 'Machine Learning', 'Software Architecture', 'AI Ethics'],
  },
  {
    id: 2,
    institution: 'Aptech Pakistan',
    degree: 'Advanced Diploma in Software Engineering',
    duration: 'June 2023 – Feb 2026',
    status: 'In Progress',
    description:
      'Industry-track diploma: full-stack web development, database design, mobile app development with Flutter, and professional software engineering practices.',
    highlights: ['Full Stack Web Dev', 'Flutter Mobile', 'Database Management', 'Project Management'],
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Academic</div>
          <h3 className="section-title">My <em>Education</em></h3>
          <p className="section-subtitle">
            Dual-track: university theory running in parallel with an industry diploma.
          </p>
        </div>

        <div className="edu-list">
          {educationData.map((edu) => (
            <div className="edu-row" key={edu.id}>
              <div className="edu-row__left">
                <span className={`edu-status ${edu.status === 'Current' ? 'edu-status--active' : ''}`}>
                  {edu.status}
                </span>
                <span className="edu-duration">{edu.duration}</span>
              </div>

              <div className="edu-row__content">
                <h3 className="edu-degree">{edu.degree}</h3>
                <div className="edu-institution">{edu.institution}</div>
                <p className="edu-desc">{edu.description}</p>
                <div className="edu-tags">
                  {edu.highlights.map((h) => (
                    <span className="tag" key={h}>{h}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
