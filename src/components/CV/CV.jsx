import React, { useState } from "react";
import "./CV.css";

const TECH_GROUPS = [
  { label: "Frontend", value: "React, JavaScript, HTML5, CSS3, Bootstrap, Responsive Design" },
  { label: "Backend & API", value: "Node.js, Express, Python, Flask, PHP, API REST, stack MERN" },
  { label: "Bases de données", value: "MongoDB, SQL, MySQL, SQLite" },
  { label: "IA & automatisation", value: "Intégration de LLM (API Claude), IA générative, n8n, automatisation de workflows" },
  { label: "Déploiement & outils", value: "Git, GitHub, Docker, Vercel, Render" },
  { label: "ERP & analyse", value: "Odoo (ERP), Excel, Power BI" },
  { label: "Sécurité", value: "Cybersécurité, authentification JWT, hachage des mots de passe, RBAC, HTTPS" },
  { label: "Méthodes", value: "Agile / Scrum, travail en équipe" },
];

const SOFT_SKILLS = [
  "Esprit d'initiative",
  "Autonomie",
  "Capacité d'adaptation",
  "Résolution de problèmes",
  "Esprit d'équipe",
  "Apprentissage continu",
];

function CV() {
  const [viewMode, setViewMode] = useState("structured");

  return (
    <section className="cv-section" id="cv">
      <div className="section-header">
        <div className="section-header-left">
          <p className="section-number">
            04 <span className="dash">──</span>
          </p>
          <h2 className="section-title">Curriculum Vitae</h2>
          <p className="section-desc">
            Consultez mon parcours complet en ligne ou téléchargez la version PDF prête à imprimer.
          </p>
        </div>

        <div className="cv-header-actions">
          <div className="cv-mode-switch" role="tablist" aria-label="Mode d'affichage du CV">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "structured"}
              className={`cv-mode-btn ${viewMode === "structured" ? "active" : ""}`}
              onClick={() => setViewMode("structured")}
            >
              Vue structurée
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "pdf"}
              className={`cv-mode-btn ${viewMode === "pdf" ? "active" : ""}`}
              onClick={() => setViewMode("pdf")}
            >
              Aperçu PDF
            </button>
          </div>

          <a
            href="/cv.pdf"
            download="CV_Aya_Ait_Elhadj.pdf"
            className="cv-download-btn"
          >
            Télécharger le CV (PDF)
          </a>
        </div>
      </div>

      {viewMode === "pdf" ? (
        <div className="cv-pdf-frame-wrap">
          <iframe
            src="/cv.pdf"
            title="CV Aya Ait Elhadj"
            className="cv-pdf-iframe"
          />
          <div className="cv-pdf-fallback">
            <a href="/cv.pdf" target="_blank" rel="noreferrer" className="cv-open-link">
              Ouvrir le PDF dans un nouvel onglet →
            </a>
          </div>
        </div>
      ) : (
        <div className="cv-sheet">
          {/* En-tête du CV */}
          <header className="cv-sheet-header">
            <div>
              <h3 className="cv-name">AYA AIT ELHADJ</h3>
              <p className="cv-headline">
                Développeuse Web Full-Stack Junior | React · Node.js · IA
              </p>
              <p className="cv-meta-line">
                Casablanca, Maroc ·{" "}
                <a href="mailto:Ayaaitelhadj26@gmail.com">Ayaaitelhadj26@gmail.com</a> ·{" "}
                06 94 45 97 29
              </p>
            </div>
            <div className="cv-pfe-badge">
              Recherche Stage PFE · 3 mois
              <span>Décembre 2026 – Février 2027</span>
            </div>
          </header>

          {/* Profil */}
          <div className="cv-block">
            <h4 className="cv-block-title">Profil</h4>
            <p className="cv-profile-text">
              Étudiante en 2e année de Développement Digital et Intelligence Artificielle (OFPPT),
              je conçois et déploie des applications web complètes avec la stack MERN (MongoDB,
              Express, React, Node.js) et Flask. J&apos;y intègre de l&apos;IA et de l&apos;automatisation
              (API Claude, n8n). J&apos;ai créé Globuz, une plateforme trilingue de mise en relation
              entre étudiants et entreprises, et réalisé, avec React et Node.js, une interface de
              suivi de projets Odoo lors de mon stage chez B2B Soft. Sensibilisée à la cybersécurité,
              j&apos;ai obtenu la certification Cybersecurity Essentials.
            </p>
          </div>

          <div className="cv-two-cols">
            {/* Colonne gauche : Expérience + Projets + Formation */}
            <div className="cv-col-main">
              <div className="cv-block">
                <h4 className="cv-block-title">Expérience professionnelle</h4>
                <div className="cv-item">
                  <div className="cv-item-head">
                    <strong>Stagiaire – Développement Web et environnement ERP Odoo</strong>
                    <span className="cv-date">Été 2026 · 2 mois</span>
                  </div>
                  <p className="cv-org">B2B Soft, Casablanca</p>
                  <ul className="cv-list">
                    <li>Développement d&apos;une interface de suivi des projets Odoo avec React et Node.js, intégrant la génération automatique de comptes rendus.</li>
                    <li>Participation à un projet de déploiement d&apos;un ERP Odoo : étude de l&apos;architecture et du plan de reprise après sinistre.</li>
                    <li>Étude comparative de cinq datacenters marocains pour l&apos;hébergement de l&apos;ERP (matrice de décision pondérée sous Excel).</li>
                    <li>Rédaction du rapport de stage.</li>
                  </ul>
                </div>
              </div>

              <div className="cv-block">
                <h4 className="cv-block-title">Projets clés</h4>
                <div className="cv-item">
                  <div className="cv-item-head">
                    <strong>Globuz | Plateforme trilingue étudiants–entreprises</strong>
                    <span className="cv-date">2025 – Présent</span>
                  </div>
                  <p className="cv-org">FR / AR / EN · globuz.org</p>
                  <ul className="cv-list">
                    <li>Frontend React, backend Node.js / Express, base de données MongoDB.</li>
                    <li>Intégration de l&apos;IA via l&apos;API Claude et automatisation de processus avec n8n.</li>
                    <li>Sécurité : authentification JWT, hachage des mots de passe, validation des données et HTTPS.</li>
                  </ul>
                </div>

                <div className="cv-item">
                  <div className="cv-item-head">
                    <strong>Rihla | Plateforme de tourisme au Maroc</strong>
                    <span className="cv-date">Projet OFPPT · 2026</span>
                  </div>
                  <ul className="cv-list">
                    <li>Plateforme multilingue responsive avec tableaux de bord (admin, touristes, guides).</li>
                    <li>API REST Flask &amp; SQLite avec gestion des accès par rôles (RBAC) et conteneurisation Docker.</li>
                  </ul>
                </div>
              </div>

              <div className="cv-block">
                <h4 className="cv-block-title">Formation</h4>
                <div className="cv-item">
                  <div className="cv-item-head">
                    <strong>Technicien Spécialisé – Développement Digital et IA</strong>
                    <span className="cv-date">2025 – Présent</span>
                  </div>
                  <p className="cv-org">OFPPT, Casablanca</p>
                </div>
                <div className="cv-item">
                  <div className="cv-item-head">
                    <strong>Baccalauréat Sciences Physiques – Option française</strong>
                    <span className="cv-date">2025</span>
                  </div>
                  <p className="cv-org">Lycée Ibn Arabi, Casablanca</p>
                </div>
              </div>
            </div>

            {/* Colonne droite : Compétences, Soft Skills, Certifications, Langues */}
            <div className="cv-col-side">
              <div className="cv-block">
                <h4 className="cv-block-title">Compétences techniques</h4>
                <div className="cv-tech-list">
                  {TECH_GROUPS.map((group) => (
                    <div key={group.label} className="cv-tech-row">
                      <span className="cv-tech-label">{group.label}</span>
                      <span className="cv-tech-val">{group.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-block">
                <h4 className="cv-block-title">Soft Skills</h4>
                <div className="cv-pills">
                  {SOFT_SKILLS.map((skill) => (
                    <span key={skill} className="cv-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cv-block">
                <h4 className="cv-block-title">Certifications</h4>
                <ul className="cv-list">
                  <li>Cybersecurity Essentials – OFPPT</li>
                  <li>Power BI – OFPPT</li>
                </ul>
              </div>

              <div className="cv-block">
                <h4 className="cv-block-title">Langues</h4>
                <ul className="cv-list">
                  <li><strong>Arabe :</strong> langue maternelle</li>
                  <li><strong>Français :</strong> courant</li>
                  <li><strong>Anglais :</strong> élémentaire</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default CV;
