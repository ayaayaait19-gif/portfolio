function Navbar() {
  return (
    <nav className="navbar">
      <a href="#accueil" className="nav-logo" id="logo">
        AYA<span className="dot">.</span>
      </a>

      <div className="nav-links">
        <a href="#accueil" className="nav-link active">Accueil</a>
        <a href="#about" className="nav-link">À propos</a>
        <a href="#competences" className="nav-link">Compétences</a>
        <a href="#projets" className="nav-link">Projets</a>
        <a href="#experience" className="nav-link">Expérience</a>
        <a href="/cv.pdf" target="_blank" rel="noreferrer" className="nav-link">CV</a>
      </div>

      <a href="#contact" className="nav-cta">
        <span>Me contacter</span>
        <svg className="plane-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </a>
    </nav>
  );
}

export default Navbar;
