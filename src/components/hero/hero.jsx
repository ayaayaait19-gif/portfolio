import { useEffect, useState } from "react";
import heroIllus from "../../assets/hero_illus.jpg";

const TYPED_PHRASES = [
  "Développeuse Full Stack",
  "Créatrice d'applications web",
  "Passionnée d'IA & Code",
];

function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPED_PHRASES[phraseIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1700;
    } else if (isDeleting && charIndex === 0) {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPED_PHRASES.length);
      } else {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const typedText = TYPED_PHRASES[phraseIndex].substring(0, charIndex);

  return (
    <section className="hero" id="accueil">
      <div className="hero-container">
        {/* Colonne gauche */}
        <div className="hero-left" id="about">
          <p className="handwritten-note">Créer des solutions web utiles.</p>

          <p className="hero-intro">
            Bonjour, je suis <span className="hero-intro-dash">──</span>
          </p>

          <h1 className="hero-title">
            <span className="hero-name">
              AYA<span className="dot">.</span>
            </span>
            <span className="hero-role typing-wrapper">
              <span id="typed-text">{typedText}</span>
              <span className="typing-cursor">|</span>
            </span>
          </h1>

          <p className="hero-desc">
            Je conçois et développe des applications web modernes,
            performantes et intuitives. Passionnée par la technologie
            et les solutions innovantes.
          </p>

          {/* Badges technologies avec logos */}
          <div className="hero-tech-badges">
            <span className="tech-badge">
              <svg className="badge-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#00d8ff" strokeWidth="1.8">
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(0 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
                <circle cx="12" cy="12" r="1.8" fill="#00d8ff" />
              </svg>
              React
            </span>

            <span className="tech-badge">
              <svg className="badge-icon" viewBox="0 0 24 24" width="15" height="15" fill="#3c873a">
                <polygon points="12 2, 21 7, 21 17, 12 22, 3 17, 3 7" stroke="#3c873a" strokeWidth="1.5" fill="none" />
                <circle cx="12" cy="12" r="3" fill="#3c873a" />
              </svg>
              Node.js
            </span>

            <span className="tech-badge">
              <span className="js-box">JS</span>
              JavaScript
            </span>

            <span className="tech-badge">
              <span className="php-pill">PHP</span>
              PHP
            </span>

            <span className="tech-badge">
              <svg className="badge-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#4DB33D" strokeWidth="2">
                <path d="M12 2 C7 8, 7 16, 12 22 C17 16, 17 8, 12 2 Z" fill="#4DB33D" fillOpacity="0.2" />
                <line x1="12" y1="2" x2="12" y2="22" stroke="#4DB33D" />
              </svg>
              MongoDB
            </span>

            <span className="tech-badge">
              <svg className="badge-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#00758f" strokeWidth="2">
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
              </svg>
              MySQL
            </span>
          </div>

          {/* Boutons d'action */}
          <div className="hero-actions">
            <a href="#projets" className="btn-primary">
              Voir mes projets <span className="btn-arrow">→</span>
            </a>
            <a href="#contact" className="btn-outline">
              Me contacter
              <svg className="mail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Colonne droite : Illustration laptop + doodle + dock */}
        <div className="hero-right">
          {/* Whimsical note : "Build digital solutions." */}
          <div className="hero-doodle">
            <span className="doodle-text">Build<br />digital<br />solutions.</span>
            <svg className="doodle-arrow" width="46" height="42" viewBox="0 0 50 45" fill="none">
              <path d="M5 8 C18 4, 34 16, 28 36" stroke="#087f78" strokeWidth="2" strokeLinecap="round" fill="none" strokeDasharray="1 0" />
              <path d="M22 32 L28 37 L33 30" stroke="#087f78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Glow / blob mint organique */}
          <div className="hero-blob"></div>

          {/* Image laptop */}
          <div className="hero-image-card">
            <img src={heroIllus} alt="Développement Full Stack workspace" />
          </div>

          {/* Dock flottant vertical droit */}
          <div className="hero-dock">
            <div className="dock-pill">
              <div className="dock-item" title="React">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00d8ff" strokeWidth="1.8">
                  <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(0 12 12)" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
                  <circle cx="12" cy="12" r="1.6" fill="#00d8ff" />
                </svg>
              </div>
              <div className="dock-item node-brand" title="Node.js">
                <span>node</span>
              </div>
              <div className="dock-item php-brand" title="PHP">
                <span>php</span>
              </div>
              <div className="dock-item db-brand" title="Database">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#087f78" strokeWidth="2">
                  <ellipse cx="12" cy="6" rx="8" ry="3" />
                  <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
                  <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
