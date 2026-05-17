import './Skills.css';

const skillGroups = [
  {
    id: 'web',
    label: 'Web — Full Stack',
    skills: [
      'React', 'Node.js', 'Express', 'MongoDB',
      'ASP.NET Core MVC', 'C#', 'Entity Framework',
      'PHP', 'MySQL', 'MS SQL Server',
      'HTML5', 'CSS3', 'JavaScript ES6+', 'Bootstrap 5',
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    skills: ['Flutter', 'Dart', 'Firebase', 'Flame Engine', 'Google Maps SDK'],
  },
  {
    id: 'ai',
    label: 'AI & Data',
    skills: ['Ollama', 'Llama 3', 'Python', 'Machine Learning basics', 'Data Analysis'],
  },
  {
    id: 'tools',
    label: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Postman', 'REST APIs', 'JWT Auth'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Capabilities</div>
          <h3 className="section-title">Technical <em>stack</em></h3>
          <p className="section-subtitle">
            What I actually use when building things — no padded percentages, just the tools.
          </p>
        </div>

        <div className="skills__table">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.id}>
              <div className="skill-group__label">{group.label}</div>
              <div className="skill-group__tags">
                {group.skills.map((s) => (
                  <span className="skill-pill" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
