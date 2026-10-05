const skillsData = [
  {
    id: "frontend",
    title: "Frontend",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    items: [
      "HTML5 / CSS3",
      "JavaScript (ES6+)",
      "React",
      "Bootstrap / Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" strokeWidth="2.5" />
        <line x1="6" y1="18" x2="6.01" y2="18" strokeWidth="2.5" />
      </svg>
    ),
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "JWT",
    ],
  },
  {
    id: "database",
    title: "Base de données",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    items: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    id: "tools",
    title: "Outils",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    items: [
      "Git / GitHub",
      "VS Code",
      "Postman",
      "Docker",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="competences">
      <div className="section-header">
        <div className="section-header-left">
          <p className="section-number">
            02 <span className="dash">──</span> Compétences
          </p>
          <h2 className="section-title">Ce avec quoi je travaille</h2>
        </div>
        <a className="section-header-link" href="#competences">
          Toutes mes compétences <span>→</span>
        </a>
      </div>

      <div className="skills-grid">
        {skillsData.map((cat) => (
          <div key={cat.id} className="skill-card">
            <div className="skill-card-icon">{cat.icon}</div>
            <h3 className="skill-card-title">{cat.title}</h3>
            <ul className="skill-items-list">
              {cat.items.map((item) => (
                <li key={item}>
                  <span className="skill-bullet">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
