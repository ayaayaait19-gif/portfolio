import React, { useEffect, useMemo, useRef, useState } from "react";
import projects from "./data/projects";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  CodeIcon,
  DatabaseIcon,
  DownloadIcon,
  FileTextIcon,
  GithubIcon,
  GlobeIcon,
  LayoutIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MoonIcon,
  ServerIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  SunIcon,
  XIcon,
} from "./components/Icons";

const ROLES_LIST = [
  "Développeuse Full Stack",
  "Créatrice d'applications web",
  "Spécialisée en Développement & IA",
];

const FILTERS = [
  { id: "all", label: `Tous (${projects.length})` },
  { id: "fullstack", label: "Full Stack" },
  { id: "ia", label: "IA & Data" },
  { id: "vitrine", label: "Site Vitrine" },
];

const SERVICES = [
  {
    icon: CodeIcon,
    title: "Développement Web",
    desc: "Sites vitrines professionnels et applications web sur mesure développés avec React, Node.js, Flask et PHP.",
  },
  {
    icon: SmartphoneIcon,
    title: "Design Responsive",
    desc: "Interfaces modernes orientées mobile-first offrant une navigation fluide sur ordinateur, tablette et smartphone.",
  },
  {
    icon: DatabaseIcon,
    title: "API & Bases de données",
    desc: "Architecture backend sécurisée, création d'API REST et structuration de données MySQL, SQLite et MongoDB.",
  },
  {
    icon: SparklesIcon,
    title: "Intégration IA & Outils",
    desc: "Automatisation intelligente (n8n, API Claude), assistants métiers et systèmes de recommandation adaptés.",
  },
];

function App() {
  // 0. Mode Clair / Sombre (Light par défaut)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("aya-theme") === "dark";
  });

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (isDark) {
      htmlEl.classList.add("dark");
      localStorage.setItem("aya-theme", "dark");
    } else {
      htmlEl.classList.remove("dark");
      localStorage.setItem("aya-theme", "light");
    }
  }, [isDark]);

  // Menu mobile
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    showToast(nextDark ? "Mode sombre activé" : "Mode clair activé");
  };

  // 1. Animation d'écriture dans le Hero
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES_LIST[roleIdx];
    let delay = isDeleting ? 40 : 75;

    if (!isDeleting && charIdx === current.length) {
      delay = 1900;
    } else if (isDeleting && charIdx === 0) {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIdx === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIdx === 0) {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES_LIST.length);
      } else {
        setCharIdx((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, roleIdx]);

  const typedRole = ROLES_LIST[roleIdx].slice(0, charIdx);

  // 2. Filtrage des projets
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  // Animation d'apparition au défilement (Scroll Reveal)
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  // 3. Modales (Projet, CV, Contact)
  const [selectedProject, setSelectedProject] = useState(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  const copyEmail = async () => {
    const email = "Ayaaitelhadj26@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    showToast("Email copié : " + email);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const { name, email, message } = contactForm;
    setIsSending(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ayaaitelhadj26@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Nouveau message Portfolio de ${name}`,
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur réseau");
      }

      setContactForm({ name: "", email: "", message: "" });
      setContactModalOpen(false);
      showToast("Message envoyé avec succès à Ayaaitelhadj26@gmail.com !");
    } catch {
      const mailtoUrl = `mailto:ayaaitelhadj26@gmail.com?subject=${encodeURIComponent(
        `Message Portfolio de ${name}`
      )}&body=${encodeURIComponent(`Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`)}`;
      window.location.href = mailtoUrl;
      setContactModalOpen(false);
      showToast("Ouverture de votre messagerie pour finaliser l'envoi.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Notification Toast */}
      <div
        className={`fixed bottom-5 right-5 z-50 transform transition-all duration-300 bg-slate-900 dark:bg-slate-800 border border-emerald-500/40 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium ${
          toastVisible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <span>{toastMsg || "Action effectuée"}</span>
      </div>

      {/* =========================================================
          1. NAVIGATION STICKY + BOUTON DARK MODE
      ========================================================== */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#090e16]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-white/[0.08] transition-colors duration-300">
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <a href="#accueil" className="flex flex-col leading-none group">
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              AYA
              <span className="text-[#00704a] dark:text-emerald-400 group-hover:opacity-80 transition-opacity">
                .
              </span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400 mt-1">
              Développeuse Full Stack
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <li>
              <a
                href="#accueil"
                className="text-[#00704a] dark:text-emerald-400 font-semibold border-b-2 border-[#00704a] dark:border-emerald-400 pb-1"
              >
                Accueil
              </a>
            </li>
            <li>
              <a href="#apropos" className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors">
                À propos
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#projets" className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors">
                Projets
              </a>
            </li>
            <li>
              <a href="#parcours" className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors">
                Parcours
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors"
              >
                CV
              </button>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#00704a] dark:hover:text-emerald-400 transition-colors">
                Contact
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label="Basculer le mode clair ou sombre"
              title="Changer le thème"
              className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all"
            >
              {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="bg-[#00704a] hover:bg-[#005a3c] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all"
            >
              Me recruter
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="md:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#0f1724] border-b border-slate-200 dark:border-white/10 px-6 py-4 space-y-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <a href="#accueil" onClick={() => setMobileMenuOpen(false)} className="block text-[#00704a] dark:text-emerald-400 font-semibold py-1">
              Accueil
            </a>
            <a href="#apropos" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#00704a] dark:hover:text-white py-1">
              À propos
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#00704a] dark:hover:text-white py-1">
              Services
            </a>
            <a href="#projets" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#00704a] dark:hover:text-white py-1">
              Projets
            </a>
            <a href="#parcours" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#00704a] dark:hover:text-white py-1">
              Parcours
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCvModalOpen(true);
              }}
              className="block w-full text-left hover:text-[#00704a] dark:hover:text-white py-1"
            >
              CV
            </button>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#00704a] dark:hover:text-white py-1">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* =========================================================
          2. HERO ÉDITORIAL ÉPURÉ
      ========================================================== */}
      <section id="accueil" className="hero-editorial-bg border-b border-slate-200/80 dark:border-white/[0.08] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-14 lg:pt-24 lg:pb-20">
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3 animate-hero-in">
              <span className="font-handwriting text-2xl text-[#00704a] dark:text-emerald-300">
                « Créer des solutions web utiles. »
              </span>
            </div>

            <div className="space-y-2 animate-hero-delay-1">
              <p className="text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-3">
                <span>Bonjour, je suis</span>
                <span className="w-8 h-[2px] bg-[#00704a] dark:bg-emerald-400 inline-block" />
              </p>

              <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.04]">
                AYA<span className="text-[#00704a] dark:text-emerald-400">.</span>
                <span className="block text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-800 dark:text-slate-100 mt-3 min-h-[2.8rem] sm:min-h-[3.4rem]">
                  <span>{typedRole}</span>
                  <span className="typing-cursor" aria-hidden="true" />
                </span>
              </h1>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-xl max-w-2xl leading-relaxed animate-hero-delay-2">
              Je conçois et développe des applications web modernes, performantes et intuitives, alliant sens du produit, clarté d&apos;interface et solutions innovantes basées sur l&apos;intelligence artificielle.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 animate-hero-delay-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">⚛️ React</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🟢 Node.js</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🟨 JavaScript</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🐘 PHP</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🍃 MongoDB</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🗄️ MySQL</span>
              <span className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white dark:bg-[#131d2e] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-xs">🔐 Sécurité &amp; JWT</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projets"
                className="w-full sm:w-auto justify-center bg-[#00704a] hover:bg-[#005a3c] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-7 py-3.5 rounded-xl shadow-md shadow-emerald-900/15 transition-all inline-flex items-center gap-2"
              >
                <span>Voir mes projets</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                className="w-full sm:w-auto justify-center bg-white hover:bg-slate-50 dark:bg-[#131d2e] dark:hover:bg-slate-800 text-slate-800 dark:text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-slate-300 dark:border-white/15 hover:border-[#00704a] transition-all inline-flex items-center gap-2"
              >
                <MailIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" />
                <span>Me contacter</span>
              </button>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-200/90 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Domaines d&apos;expertise
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-9 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-2">
                <LayoutIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" /> Interfaces Web Modernes
              </span>
              <span className="flex items-center gap-2">
                <ServerIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" /> Architecture Backend &amp; API
              </span>
              <span className="flex items-center gap-2">
                <DatabaseIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" /> Bases de Données SQL / NoSQL
              </span>
              <span className="flex items-center gap-2">
                <SparklesIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" /> Intégration IA
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheckIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" /> Sécurité Web &amp; RBAC
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. SECTION À PROPOS
      ========================================================== */}
      <section id="apropos" className="py-14 lg:py-16 bg-white dark:bg-[#090e16] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00704a] dark:text-emerald-400">
                À propos de moi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Concevoir des solutions web qui ont un réel impact.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Développeuse Full Stack en 2e année de <strong className="text-slate-900 dark:text-white">Développement Digital &amp; Intelligence Artificielle (OFPPT)</strong>, je conçois et déploie des applications web complètes (MERN, Flask) intégrant l&apos;IA et l&apos;automatisation (API Claude, n8n), avec une attention particulière à la sécurité et à la qualité d&apos;interface.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0" />
                  <span>Développement Full Stack &amp; IA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0" />
                  <span>Stage PFE (Déc. 2026 – Fév. 2027)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0" />
                  <span>Applications Web &amp; API REST</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0" />
                  <span>Bases de données SQL &amp; NoSQL</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="bg-[#00704a] hover:bg-[#005a3c] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <FileTextIcon className="w-4 h-4" />
                  <span>Consulter / Télécharger mon CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#f8faf9] dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/20 text-[#00704a] dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <MapPinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Localisation
                    </div>
                    <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      Casablanca, Maroc (Présentiel &amp; Télétravail)
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/20 text-[#00704a] dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <MailIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5 truncate">
                        Ayaaitelhadj26@gmail.com
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="text-xs font-semibold text-[#00704a] dark:text-emerald-400 hover:bg-emerald-100/70 dark:hover:bg-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-500/20 transition-colors shrink-0"
                  >
                    Copier
                  </button>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/20 text-[#00704a] dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <BriefcaseIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Disponibilité
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#00704a] dark:text-emerald-400 mt-0.5">
                      Stage PFE 3 mois (Déc. 2026 – Fév. 2027)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/20 text-[#00704a] dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <GlobeIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Langues
                    </div>
                    <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      Arabe (maternel), Français (courant), Anglais (élémentaire)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. SECTION SERVICES — GRILLE 4 COLONNES
      ========================================================== */}
      <section id="services" className="py-14 lg:py-16 bg-[#f8faf9] dark:bg-[#0c1320] border-y border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00704a] dark:text-emerald-400">
              Mes Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1.5">
              Ce que je peux réaliser
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  data-reveal=""
                  className="light-card-lift bg-white dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.07] hover:border-[#00704a] dark:hover:border-emerald-500/40 rounded-2xl p-5 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-[#00704a] dark:text-emerald-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{srv.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SECTION PROJETS EN VEDETTE — GRILLE COMPACTE
      ========================================================== */}
      <section id="projets" className="py-14 lg:py-16 bg-white dark:bg-[#090e16] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00704a] dark:text-emerald-400">
                Réalisations Sélectionnées
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1.5">
                Projets en vedette
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? "bg-[#00704a] text-white"
                        : "bg-slate-100 dark:bg-[#131d2e] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:text-white border border-slate-200 dark:border-white/10"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="light-card-lift group cursor-pointer bg-[#f8faf9] dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00704a] dark:hover:border-emerald-500/40 rounded-xl overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-36 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-white/95 dark:bg-slate-950/85 backdrop-blur-sm text-[#00704a] dark:text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-slate-200/80 dark:border-white/10 shadow-xs">
                    {proj.badge}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#00704a] dark:group-hover:text-emerald-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#00704a] dark:text-emerald-400 mt-0.5">
                      {proj.stackLabel}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300 group-hover:text-[#00704a] dark:group-hover:text-white">
                    <span>Voir l&apos;étude de cas</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-[#00704a] dark:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5B. SECTION PARCOURS, EXPÉRIENCE & CERTIFICATIONS
      ========================================================== */}
      <section id="parcours" className="py-14 lg:py-16 bg-[#f8faf9] dark:bg-[#0c1320] border-t border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-9">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00704a] dark:text-emerald-400">
              Expérience &amp; Formation
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1.5">
              Mon parcours &amp; certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Expérience professionnelle */}
            <div data-reveal="" className="light-card-lift lg:col-span-7 bg-white dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00704a] rounded-2xl p-5 sm:p-6 shadow-xs space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-[#00704a] dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-500/20">
                  Expérience Professionnelle
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Été 2026 · 2 mois
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Stagiaire – Développement Web &amp; Environnement ERP Odoo
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#00704a] dark:text-emerald-400 mt-0.5">
                  B2B Soft, Casablanca
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Développement d&apos;une interface de suivi des projets Odoo avec React et Node.js, intégrant la génération automatique de comptes rendus.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Participation à un projet de déploiement d&apos;un ERP Odoo : étude de l&apos;architecture et du plan de reprise après sinistre.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>Étude comparative de cinq datacenters marocains pour l&apos;hébergement de l&apos;ERP (matrice de décision pondérée sous Excel).</span>
                </li>
              </ul>
            </div>

            {/* Formation & Certifications */}
            <div data-reveal="" className="lg:col-span-5 space-y-6">
              <div className="light-card-lift bg-white dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00704a] rounded-2xl p-6 shadow-xs space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00704a] dark:text-emerald-400">
                  Formation
                </span>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Technicien Spécialisé – Développement Digital &amp; IA
                      </h4>
                      <span className="text-[11px] font-semibold text-[#00704a] dark:text-emerald-400 shrink-0">
                        2025 – Présent
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">OFPPT, Casablanca</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Baccalauréat Sciences Physiques – Option française
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                        2025
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Lycée Ibn Arabi, Casablanca</p>
                  </div>
                </div>
              </div>

              <div className="light-card-lift bg-white dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00704a] rounded-2xl p-6 shadow-xs space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00704a] dark:text-emerald-400">
                  Certifications
                </span>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <span className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 text-[#00704a] dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/20">
                    Cybersecurity Essentials – OFPPT
                  </span>
                  <span className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 text-[#00704a] dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/20">
                    Power BI – OFPPT
                  </span>
                </div>
              </div>

              <div className="light-card-lift bg-white dark:bg-[#131d2e] border border-slate-200/90 dark:border-white/[0.08] hover:border-[#00704a] rounded-2xl p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="w-4 h-4 text-[#00704a] dark:text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00704a] dark:text-emerald-400">
                    Sécurité &amp; Bonnes pratiques
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Authentification <strong className="text-slate-900 dark:text-white">JWT</strong>, hachage des mots de passe, validation des entrées, gestion des accès par rôles (<strong className="text-slate-900 dark:text-white">RBAC</strong>) et protocole <strong className="text-slate-900 dark:text-white">HTTPS</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. BANNIÈRE CTA FINALE ("TRAVAILLONS ENSEMBLE")
      ========================================================== */}
      <section id="contact" className="cta-banner-surface">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Travaillons ensemble
          </h2>
          <p className="text-emerald-50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Vous avez un projet web, une opportunité de stage PFE ou d&apos;alternance ? Je serais ravie d&apos;en discuter avec vous.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="bg-white hover:bg-emerald-50 text-[#00704a] font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg transition-all inline-flex items-center gap-2"
            >
              <span>Prendre contact</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="bg-white/15 hover:bg-white/25 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/25 transition-all"
            >
              Voir mon CV
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. PIED DE PAGE (FOOTER)
      ========================================================== */}
      <footer className="bg-[#f8faf9] dark:bg-[#070b12] border-t border-slate-200/80 dark:border-white/[0.07] py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-lg font-black text-slate-900 dark:text-white">
              AYA<span className="text-[#00704a] dark:text-emerald-400">.</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Développeuse Full Stack &amp; IA</div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-500">© 2026 AYA. Tous droits réservés.</p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ayaayaait19-gif"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/10 hover:bg-[#00704a] hover:text-white dark:hover:bg-[#00704a] text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aya-ait-elhadj"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/10 hover:bg-[#00704a] hover:text-white dark:hover:bg-[#00704a] text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              aria-label="Email"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/10 hover:bg-[#00704a] hover:text-white dark:hover:bg-[#00704a] text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors"
            >
              <MailIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* =========================================================
          MODALE 1 : ÉTUDE DE CAS PROJET
      ========================================================== */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/15 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="relative h-44 sm:h-48 bg-slate-100 dark:bg-slate-900 shrink-0">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fermer"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-[#00704a] text-white flex items-center justify-center transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-4 bg-[#00704a] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg shadow">
                {selectedProject.badge}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-3.5">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{selectedProject.title}</h3>
                <p className="text-sm font-semibold text-[#00704a] dark:text-emerald-400 mt-1">
                  {selectedProject.stackLabel}
                </p>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="bg-[#f8faf9] dark:bg-[#090e16] rounded-xl p-4 border border-slate-200/80 dark:border-white/[0.06]">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Points clés &amp; Architecture
                </div>
                <ul className="text-sm text-slate-700 dark:text-slate-200 space-y-1.5 list-disc list-inside">
                  {selectedProject.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#00704a] hover:bg-[#005a3c] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Voir le site</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-colors inline-flex items-center gap-1.5"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      setContactModalOpen(true);
                    }}
                    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-colors"
                  >
                    Demander une démo
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-4 py-2"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODALE 2 : CV PDF ORIGINAL (APERÇU + TÉLÉCHARGEMENT)
      ========================================================== */}
      {cvModalOpen && (
        <div
          onClick={() => setCvModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="bg-slate-100 dark:bg-[#0c1320] px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-bold text-sm text-slate-800 dark:text-white">
                Curriculum Vitae — AYA AIT ELHADJ
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="/cv.pdf"
                  download="CV_Aya_Ait_Elhadj.pdf"
                  className="bg-[#00704a] hover:bg-[#005a3c] text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  <span>Télécharger PDF</span>
                </a>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white border border-slate-300 dark:border-white/15 text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  <span>Plein écran</span>
                </a>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(false)}
                  aria-label="Fermer"
                  className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="w-full h-[78vh] bg-slate-200 dark:bg-slate-900">
              <iframe
                src="/cv.pdf"
                title="CV AYA AIT ELHADJ"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODALE 3 : FORMULAIRE DE CONTACT
      ========================================================== */}
      {contactModalOpen && (
        <div
          onClick={() => setContactModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop bg-white dark:bg-[#131d2e] border border-slate-200 dark:border-white/15 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setContactModalOpen(false)}
              aria-label="Fermer"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-[#00704a] text-slate-700 dark:text-white hover:text-white flex items-center justify-center transition-colors"
            >
              <XIcon className="w-4 h-4" />
            </button>

            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00704a] dark:text-emerald-400">
              Contact Direct
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 mb-2">
              Envoyez-moi un message
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Réponse rapide pour toute proposition de stage PFE, d&apos;alternance ou de projet web.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Nom complet
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-xl bg-[#f8faf9] dark:bg-[#090e16] border border-slate-200 dark:border-white/10 focus:border-[#00704a] dark:focus:border-emerald-400 focus:outline-none text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Adresse Email
                </label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#f8faf9] dark:bg-[#090e16] border border-slate-200 dark:border-white/10 focus:border-[#00704a] dark:focus:border-emerald-400 focus:outline-none text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Parlez-moi de votre projet ou opportunité..."
                  className="w-full px-4 py-3 rounded-xl bg-[#f8faf9] dark:bg-[#090e16] border border-slate-200 dark:border-white/10 focus:border-[#00704a] dark:focus:border-emerald-400 focus:outline-none text-sm text-slate-900 dark:text-white"
                />
              </div>
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#00704a] hover:bg-[#005a3c] disabled:opacity-60 disabled:cursor-not-allowed dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition-all"
              >
                {isSending ? "Envoi en cours..." : "Envoyer le message"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
