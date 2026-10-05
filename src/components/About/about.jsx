function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Colonne gauche : Contenu & Présentation */}
        <div className="about-content">
          <p className="section-number">
            À propos <span className="dash">──</span> Qui suis-je ?
          </p>

          <h2 className="about-title">
            Je suis une développeuse web passionnée par la création d&apos;expériences digitales
          </h2>

          <p className="about-paragraph">
            Étudiante en 2ème année en <strong>Développement Digital & IA</strong> à l&apos;OFPPT,
            je conçois des applications web modernes, utiles et évolutives. Avec une solide
            formation full stack, je transforme des idées en solutions concrètes et performantes.
          </p>

          <p className="about-paragraph">
            Constamment à l&apos;écoute des nouvelles technologies et des meilleures pratiques,
            j&apos;aime résoudre des problèmes complexes et créer des interfaces fluides et intuitives.
          </p>

          {/* Points forts */}
          <div className="about-highlights">
            <div className="highlight-item">
              <span className="highlight-icon">✓</span>
              <span>Développement Frontend réactif & moderne (React)</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">✓</span>
              <span>Architecture Backend & APIs RESTful (Node.js, PHP)</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">✓</span>
              <span>Modélisation de bases de données (SQL & NoSQL)</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">✓</span>
              <span>Passion pour le code propre et l&apos;apprentissage continu</span>
            </div>
          </div>
        </div>

        {/* Colonne droite : Cartes Statistiques */}
        <div className="about-stats-container">
          <div className="about-stats-grid">
            <div className="about-stat-card">
              <div className="about-stat-number">2+</div>
              <div className="about-stat-label">Ans de formation & pratique</div>
            </div>

            <div className="about-stat-card">
              <div className="about-stat-number">10+</div>
              <div className="about-stat-label">Projets & réalisations</div>
            </div>

            <div className="about-stat-card">
              <div className="about-stat-number">8+</div>
              <div className="about-stat-label">Technologies maîtrisées</div>
            </div>

            <div className="about-stat-card highlighted">
              <div className="about-stat-number">100%</div>
              <div className="about-stat-label">Passion & engagement</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
