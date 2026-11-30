// ============================================================
//  Données réelles des projets du Portfolio
// ============================================================
import globuzImg    from "../assets/project_globuz.jpg";
import maroc2030Img from "../assets/project_maroc2030.jpg";
import rdvproImg    from "../assets/project_rdvpro.jpg";
import odooImg      from "../assets/project_odoo.jpg";

const projects = [
  {
    id: 1,
    title: "MAROC 2030 (Rihla)",
    filterCategory: "ia",
    badge: "Full Stack • IA",
    stackLabel: "Python / Flask / Leaflet / IA",
    icon: "🗺️",
    category: "web",
    stack: "Flask / Leaflet / IA",
    role: "Full Stack",
    status: "En ligne",
    subtitle: "Application touristique intelligente",
    description:
      "Plateforme web touristique multilingue dédiée à la découverte du Maroc : exploration de destinations, cartographie interactive, tableaux de bord (admin, touriste, guide) et assistant intelligent.",
    features: [
      "API REST avec Flask & SQLite et gestion des accès par rôles (RBAC)",
      "Cartographie interactive Leaflet et fonctionnalités d'IA intégrées",
      "Interface responsive conteneurisée avec Docker",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python", "Flask", "SQLite", "Leaflet"],
    image: maroc2030Img,
    link: "https://touriste.vercel.app/",
    github: null,
  },
  {
    id: 2,
    title: "Globuz",
    filterCategory: "fullstack",
    badge: "Plateforme Web",
    stackLabel: "React / Node.js / MongoDB / n8n",
    icon: "🎓",
    category: "web",
    stack: "Node.js / MongoDB",
    role: "Full Stack",
    status: "En ligne",
    subtitle: "Plateforme trilingue de stages & matching",
    description:
      "Plateforme trilingue (FR / AR / EN) de mise en relation entre étudiants et entreprises avec gestion des candidatures, automatisation n8n et intégration IA via l'API Claude.",
    features: [
      "Frontend React, backend Node.js / Express et base de données MongoDB",
      "Intégration de l'IA (API Claude) et automatisation de workflows avec n8n",
      "Sécurité : authentification JWT, hachage des mots de passe et HTTPS",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Claude API", "n8n"],
    image: globuzImg,
    link: "https://www.globuz.org/",
    github: null,
  },
  {
    id: 3,
    title: "Riad-Lmadina",
    filterCategory: "vitrine",
    badge: "Site Vitrine & Réservation",
    stackLabel: "PHP / MySQL / Bootstrap / JS",
    icon: "🌿",
    category: "ui",
    stack: "PHP / MySQL / JS",
    role: "UI & Intégration",
    status: "En ligne",
    subtitle: "Réservation en ligne pour riad",
    description:
      "Application web de réservation pour le riad Al Medina, permettant aux visiteurs de consulter les chambres, vérifier les disponibilités et réserver en ligne.",
    features: [
      "Présentation soignée des chambres et services du riad",
      "Système de vérification des disponibilités et réservation en ligne",
      "Backend PHP & MySQL avec interface responsive Bootstrap",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    image: rdvproImg,
    link: "http://riad-lmadina.42web.io/",
    github: null,
  },
  {
    id: 4,
    title: "Odoo AI Assistant",
    filterCategory: "ia",
    badge: "Assistant IA",
    stackLabel: "React / Node.js / OpenAI API",
    icon: "🤖",
    category: "web",
    stack: "Node.js / OpenAI",
    role: "IA & Prototype",
    status: "Prototype",
    subtitle: "Assistant IA de gestion de projets",
    description:
      "Interface de suivi des projets Odoo développée lors de mon stage chez B2B Soft, intégrant la génération automatique de comptes rendus et l'identification des blocages.",
    features: [
      "Suivi en temps réel de l'avancement des projets Odoo",
      "Génération automatique de comptes rendus par intelligence artificielle",
      "Architecture React & Node.js orientée productivité d'équipe",
    ],
    tech: ["React", "Node.js", "Express.js", "OpenAI API", "Odoo"],
    image: odooImg,
    link: null,
    github: null,
  },
];

export default projects;
