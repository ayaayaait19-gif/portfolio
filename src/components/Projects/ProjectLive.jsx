import React, { useState } from "react";

// Icône flèche diagonale moderne
const IconArrowUpRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="modern-project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Vitrine Visuelle Interactive avec Courbure & Perspective ── */}
      <div className="mp-visual-frame">
        <div className="mp-browser-pill">
          <span className="mp-dot mp-dot-red" />
          <span className="mp-dot mp-dot-yellow" />
          <span className="mp-dot mp-dot-green" />
          <span className="mp-pill-url">{project.title.toLowerCase().replace(/[^a-z0-9]/g, "")}.app</span>
        </div>

        <div className="mp-image-container">
          <img
            src={project.image}
            alt={project.title}
            className={`mp-project-image ${isHovered ? "mp-image-scrolling" : ""}`}
            loading="lazy"
          />
          <div className="mp-image-overlay">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mp-explore-btn"
              >
                <span>Explorer le projet</span>
                <IconArrowUpRight />
              </a>
            ) : (
              <span className="mp-private-tag">Projet Privé / En interne</span>
            )}
          </div>
        </div>
      </div>

      {/* ── Contenu & Typographie Inspirée du Design ── */}
      <div className="mp-card-body">
        <div className="mp-body-top">
          <span className="mp-category-badge">{project.category}</span>
          <span className="mp-index-number">0{index + 1}</span>
        </div>

        <h3 className="mp-project-title">
          {project.title}
          <span className="mp-title-dot">.</span>
        </h3>

        <p className="mp-project-subtitle">{project.subtitle}</p>
        <p className="mp-project-desc">{project.description}</p>

        <div className="mp-tech-pills">
          {project.tech.map((t) => (
            <span key={t} className="mp-tech-pill">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
