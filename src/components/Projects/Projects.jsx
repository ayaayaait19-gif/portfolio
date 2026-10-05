import globuzImg from "../../assets/project_globuz.jpg";
import maroc2030Img from "../../assets/project_maroc2030.jpg";
import riadImg from "../../assets/project_riad.jpg";
import odooAiImg from "../../assets/project_odoo_ai.jpg";

const projectsData = [
  {
    id: 1,
    title: "Globuz",
    subtitle: "Plateforme de stages & matching",
    description:
      "Plateforme dédiée aux stages permettant aux étudiants de découvrir des opportunités et de gérer leurs candidatures, avec un système de matching entre profils et offres.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "n8n"],
    image: globuzImg,
    link: "https://www.globuz.org/",
    github: null,
  },
  {
    id: 2,
    title: "MAROC 2030",
    subtitle: "Application touristique intelligente",
    description:
      "Application web touristique dédiée à la découverte du Maroc, avec exploration de destinations, carte interactive et un assistant touristique intelligent.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask", "SQLite", "Leaflet"],
    image: maroc2030Img,
    link: "https://touriste.vercel.app/",
    github: null,
  },
  {
    id: 3,
    title: "Riad-Lmadina",
    subtitle: "Réservation en ligne pour riad",
    description:
      "Application web de réservation pour le riad Al Medina, permettant de consulter les chambres, vérifier les disponibilités et gérer les réservations en ligne.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    image: riadImg,
    link: "http://riad-lmadina.42web.io/",
    github: null,
  },
  {
    id: 4,
    title: "Odoo AI Assistant",
    subtitle: "Assistant IA de gestion de projets",
    description:
      "Prototype d'un assistant intelligent pour suivre l'avancement des projets, identifier les blocages et générer automatiquement des comptes rendus.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "OpenAI API"],
    image: odooAiImg,
    link: null,
    github: null,
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-box">
        <img src={project.image} alt={project.title} />
        {project.link && (
          <a
            className="project-image-overlay"
            href={project.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`Voir ${project.title}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        )}
      </div>

      <div className="project-body">
        <div className="project-title-row">
          <h3 className="project-name">{project.title}</h3>
          {project.link && (
            <svg className="external-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          )}
        </div>

        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tech.map((t) => (
            <span key={t} className="project-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.link ? (
            <a
              className="project-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Voir le projet <span>→</span>
            </a>
          ) : (
            <span className="project-link-disabled">Projet privé</span>
          )}
          {project.github && (
            <a
              className="project-github-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Project() {
  return (
    <section className="projects-section" id="projets">
      <div className="section-header">
        <div className="section-header-left">
          <p className="section-number">
            01 <span className="dash">──</span>
          </p>
          <h2 className="section-title">Mes projets</h2>
          <p className="section-desc">
            Voici les projets sur lesquels j&apos;ai travaillé. Chaque projet
            est une opportunité d&apos;apprendre et de créer des solutions concrètes.
          </p>
        </div>
      </div>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Project;
