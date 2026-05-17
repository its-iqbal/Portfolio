import './Experience.css';

const responsibilities = [
  'Managed office documentation, scheduling, and record-keeping',
  'Coordinated inter-departmental communications and daily workflow',
  'Handled data entry and report generation using Microsoft Office',
  'Provided administrative support across multiple departments',
];

const skills = ['Microsoft Office', 'Data Entry', 'Communication', 'Time Management', 'Record Keeping'];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Work</div>
          <h3 className="section-title">Work <em>Experience</em></h3>
          <p className="section-subtitle">
            Professional background outside of code — organisation, communication, deadline management.
          </p>
        </div>

        <div className="exp-list">
          <div className="exp-row">
            <div className="exp-row__left">
              <span className="exp-type">Part-Time</span>
              <span className="exp-duration">Sep 2023 – Present</span>
              <span className="exp-location">Karachi, PK</span>
            </div>

            <div className="exp-row__content">
              <h3 className="exp-role">Office Assistant</h3>
              <div className="exp-company">Organisation — Karachi, Pakistan</div>

              <ul className="exp-list-items">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="exp-tags">
                {skills.map((s) => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Available banner — stripped down */}
        <div className="available-strip">
          <div className="available-strip__left">
            <span className="hero__status-dot" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} />
            <strong>Open to junior developer roles and internships</strong>
            <span>— MERN, ASP.NET, or Flutter teams</span>
          </div>
          <a href="mailto:imiqbal7070@gmail.com" className="btn btn-primary">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
