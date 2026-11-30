import React, { useState } from "react";
import projects from "../../data/projects";
import "./Projects.css";

function Projects() {
  const [currentActive, setCurrentActive] = useState(
    projects.length > 2 ? 2 : 0
  );

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentActive((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentActive((prev) => (prev + 1) % projects.length);
  };

  const handleCta = (e, proj) => {
    e.stopPropagation();
    if (proj.link) {
      window.open(proj.link, "_blank", "noopener,noreferrer");
    } else {
      alert(`Projet sélectionné : ${proj.title} (prototype privé)`);
    }
  };

  return (
    <section className="projects-section projects-wrapper" id="projets">
      <div className="section-header">
        <div className="section-header-left">
          <p className="section-number">
            01 <span className="dash">──</span>
          </p>
        </div>
      </div>

      <div className="projects-canvas">
        {/* Grand cercle vert pastel décoratif clippé proprement dans le cadre blanc */}
        <div className="canvas-bg-clip" aria-hidden="true">
          <div className="bg-circle" />
        </div>

        {/* Barre supérieure (repères visuels / navigation rapide) */}
        <div className="top-bar">
          <div className="top-links">
            <span>PROJETS</span>
            <span>STACK</span>
            <span>DÉMOS</span>
          </div>
          <div className="top-right">
            <span>SÉLECTION</span>
            <span className="dot-badge">●</span>
          </div>
        </div>

        {/* En-tête de la section projets */}
        <div className="hero-row">
          <div className="left-note">
            <p className="small-label">
              PORTFOLIO <strong>AYA.</strong>
            </p>
            <p className="sub-note">
              Clique sur une carte ou utilise les flèches pour changer le projet actif.
            </p>
          </div>
          <h2 className="big-green-title">
            Mes projets
            <br />
            les plus récents
          </h2>
        </div>

        {/* Grille à 4 colonnes pour les cartes de projets */}
        <div className="cards-row" id="cards-row">
          {projects.map((proj, index) => {
            const isActive = index === currentActive;
            return (
              <article
                key={proj.id}
                className={`p-card ${isActive ? "active" : ""}`}
                onClick={() => setCurrentActive(index)}
              >
                <button
                  type="button"
                  className="card-arrow prev"
                  aria-label="Projet précédent"
                  onClick={handlePrev}
                >
                  &lt;
                </button>
                <button
                  type="button"
                  className="card-arrow next"
                  aria-label="Projet suivant"
                  onClick={handleNext}
                >
                  &gt;
                </button>
                <img src={proj.image} alt={proj.title} className="p-thumb" />
                <div>
                  <h3 className="p-title">{proj.title}</h3>
                  <div className="p-specs">
                    <div className="p-spec-row">
                      <span>Stack</span>
                      <strong>{proj.stack}</strong>
                    </div>
                    <div className="p-spec-row">
                      <span>Rôle</span>
                      <strong>{proj.role}</strong>
                    </div>
                    <div className="p-spec-row">
                      <span>Statut</span>
                      <strong>{proj.status}</strong>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="p-cta"
                  onClick={(e) => handleCta(e, proj)}
                >
                  {proj.link ? "VOIR LE PROJET" : "PROJET PRIVÉ"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
