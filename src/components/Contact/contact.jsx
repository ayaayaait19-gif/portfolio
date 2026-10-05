import { useState } from "react";
import contactIllus from "../../assets/contact_illus.jpg";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const myEmail = "ayaaitelhadj26@gmail.com";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Création du lien mailto automatique
    const mailtoUrl = `mailto:${myEmail}?subject=${encodeURIComponent(
      formData.subject || `Message de ${formData.name} via le Portfolio`
    )}&body=${encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setIsSubmitted(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="contact-section-wrapper" id="contact">
      {/* Bannière de la maquette */}
      <div className="contact-banner-card">
        <div className="contact-banner-content">
          <h2 className="contact-banner-title">
            On construit quelque chose<br />d&apos;incroyable ensemble ?
          </h2>
          <p className="contact-banner-desc">
            Disponible pour stage, alternance et opportunités Full Stack.
          </p>
          <a className="contact-banner-cta" href="#contact-form-block">
            <span>Envoyer un message</span>
            <svg className="plane-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </a>
        </div>

        <div className="contact-banner-visual">
          <svg className="contact-doodle-arrow" width="60" height="40" viewBox="0 0 60 40" fill="none">
            <path d="M5 30 C 25 35, 45 25, 48 8" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M42 12 L 48 8 L 52 16" stroke="#087f78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="contact-img-wrap">
            <img src={contactIllus} alt="Let's talk - Workspace" />
          </div>
        </div>
      </div>

      {/* Bloc interactif de contact : Informations + Formulaire */}
      <div className="contact-form-grid" id="contact-form-block">
        {/* Colonne gauche : Coordonnées directes */}
        <div className="contact-info-panel">
          <p className="section-number">
            Contact <span className="dash">──</span> Discutons
          </p>
          <h3 className="contact-info-title">Restons en contact</h3>
          <p className="contact-info-desc">
            Vous avez un projet, une offre de stage ou une opportunité de collaboration ?
            N&apos;hésitez pas à m&apos;écrire, je vous répondrai dans les plus brefs délais.
          </p>

          <div className="contact-channels">
            {/* Email avec bouton copier */}
            <div className="channel-card">
              <div className="channel-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="channel-text">
                <div className="channel-label">Email direct</div>
                <div className="channel-value">{myEmail}</div>
              </div>
              <button type="button" className="copy-btn" onClick={copyEmail} title="Copier l'email">
                {copied ? "Copié !" : "Copier"}
              </button>
            </div>

            {/* Disponibilité */}
            <div className="channel-card">
              <div className="channel-icon status-pulse">
                <span className="pulse-dot"></span>
              </div>
              <div className="channel-text">
                <div className="channel-label">Disponibilité</div>
                <div className="channel-value">Ouverte aux stages & alternances</div>
              </div>
            </div>

            {/* Localisation */}
            <div className="channel-card">
              <div className="channel-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#087f78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="channel-text">
                <div className="channel-label">Localisation</div>
                <div className="channel-value">Maroc (Disponible sur place ou remote)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne droite : Formulaire de contact */}
        <div className="contact-form-panel">
          {isSubmitted ? (
            <div className="form-success-box">
              <div className="success-icon">✓</div>
              <h4>Message préparé avec succès !</h4>
              <p>Votre client de messagerie s&apos;est ouvert pour finaliser l&apos;envoi.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", subject: "", message: "" });
                }}
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Votre nom complet</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Ex: Sarah Benali"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Votre adresse email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="nom@entreprise.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet / Motif</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Opportunité de stage / Projet web"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Votre message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Bonjour Aya, j'ai vu votre portfolio et j'aimerais échanger avec vous concernant..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                <span>Envoyer le message</span>
                <svg className="plane-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
