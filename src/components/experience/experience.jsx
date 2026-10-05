const experienceData = [
  {
    id: 1,
    period: "2026 — Aujourd'hui",
    title: "2ème année — OFPPT",
    subtitle: "Développement Digital & IA",
    description:
      "Approfondissement des technologies web et préparation aux modules avancés (React, etc.).",
  },
  {
    id: 2,
    period: "2025 — 2026",
    title: "1ère année — OFPPT",
    subtitle: "Développement Digital & IA",
    description:
      "Bases du développement web, bases de données, intelligence artificielle et projets pratiques.",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-header">
        <div className="section-header-left">
          <p className="section-number">
            03 <span className="dash">──</span> Expérience
          </p>
          <h2 className="section-title">Mon parcours</h2>
        </div>
        <a className="section-header-link" href="/cv.pdf" target="_blank" rel="noreferrer">
          Voir mon CV <span>→</span>
        </a>
      </div>

      <div className="experience-layout">
        {/* Colonne gauche : Timeline */}
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {experienceData.map((item) => (
            <div key={item.id} className="timeline-row">
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-node">
                <span className="timeline-dot"></span>
              </div>
              <div className="timeline-details">
                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-subtitle">{item.subtitle}</h4>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Colonne droite : Carte Citation */}
        <div className="quote-card">
          <span className="quote-mark">“</span>
          <p className="quote-text">
            Chaque projet est une nouvelle occasion d&apos;apprendre et de progresser.
          </p>
          <div className="quote-bar"></div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
