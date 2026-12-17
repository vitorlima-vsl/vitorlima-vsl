// Detecção de idioma do portfólio:
// - Português (pt*) ou Espanhol (es*) -> Português (pt)
// - Qualquer outro idioma -> Inglês (en)
// - Suporta ?lang=en ou ?lang=pt na URL para testes ou compartilhamento direto.

export function detectLanguage() {
  const param = new URLSearchParams(window.location.search)
    .get("lang")
    ?.toLowerCase();
  if (param === "en" || param === "pt") {
    return param;
  }

  const primary = (
    navigator.languages?.[0] ||
    navigator.language ||
    "pt"
  ).toLowerCase();

  if (primary.startsWith("pt") || primary.startsWith("es")) {
    return "pt";
  }

  return "en";
}

export const LANG = detectLanguage();
export const IS_EN = LANG === "en";

const RESUMES = {
  pt: {
    primary: {
      href: "docs/Curriculo_Vitor_Lima.pdf",
      download: "Curriculo_Vitor_Lima.pdf",
      label: "ACESSAR CURRÍCULO",
    },
    secondary: {
      href: "docs/Resume_Vitor_Lima_EN.pdf",
      download: "Resume_Vitor_Lima_EN.pdf",
      label: "CV em Inglês (PDF)",
      ariaLabel: "Baixar currículo em inglês (PDF)",
    },
  },
  en: {
    primary: {
      href: "docs/Resume_Vitor_Lima_EN.pdf",
      download: "Resume_Vitor_Lima_EN.pdf",
      label: "DOWNLOAD RESUME",
    },
    secondary: {
      href: "docs/Curriculo_Vitor_Lima.pdf",
      download: "Curriculo_Vitor_Lima.pdf",
      label: "Currículo em Português (PDF)",
      ariaLabel: "Download resume in Portuguese (PDF)",
    },
  },
};

const EN_TEXT = {
  "logo.line1": "FULL STACK",
  "logo.line2": "DEVELOPER",
  "nav.about": "ABOUT",
  "nav.projects": "PROJECTS",
  "nav.experience": "EXPERIENCE",
  "nav.skills": "SKILLS",
  "home.subtitle": "PORTFOLIO",
  "home.descRole": "Full Stack & UI/UX",
  "home.descPrefix": "Developer",
  "about.sub": "// ABOUT ME",
  "about.title": "My Story",
  "about.badge": "FULL STACK & UI/UX DEV",
  "about.note":
    "I work well in teams, value clear communication, and pursue continuous learning to keep improving my deliveries — moving comfortably across front-end, back-end, mobile, and product.",
  "about.eduLabel": "EDUCATION • 2022 — PRESENT",
  "about.eduCourse": "Applied and Computational Mathematics",
  "about.eduSchool": "Federal University of Sergipe (UFS)",
  "about.m1Year": "AGE 12",
  "about.m1Title": "First lines of code",
  "about.m1Desc":
    "Started coding early by exploring logic and technology hands-on.",
  "about.m2Title": "Web Development",
  "about.m2Desc":
    "Focused on web applications, responsive interfaces, and solid front-end & back-end fundamentals.",
  "about.m3Title": "Production Projects",
  "about.m3Desc":
    "First real-world freelance deliveries — landing pages, CRUD systems, and databases.",
  "about.m4Title": "Formal Career",
  "about.m4Desc":
    "Joined DITIN and grew continuously across public systems, mobile apps, and state-level platforms.",
  "filter.featured": "Featured",
  "filter.all": "All",
  "exp.sub": "// CAREER",
  "exp.title": "Professional Experience",
  "exp.text":
    "My journey in tech, from early freelance deliveries to public-sector systems and digital products in production.",
  "exp.1.period": "08/17/2026 — Present",
  "exp.1.status": "CURRENT",
  "exp.1.role": "Full Stack Developer",
  "exp.1.company": "EMGETIS (Government of Sergipe)",
  "exp.1.desc":
    "Working as a Full Stack Developer building the new corporate institutional e-mail system (Expresso 3), developing the Gol da Gente app and platform, implementing enterprise identity solutions (Keycloak SSO & LDAP), and building and evolving 40+ State Government of Sergipe websites and portals.",
  "exp.1.t2": "E-MAIL SYSTEM",
  "exp.1.t4": "STATE PORTALS",
  "exp.2.period": "01/09/2026 — 06/30/2026",
  "exp.2.role": "Mobile & Product Developer",
  "exp.2.desc":
    "Played an active role primarily developing the KipperFit mobile app (published on the App Store) and its landing page, while also participating in talks and client meetings contributing technical vision and business direction.",
  "exp.2.link": "View KipperFit on the App Store",
  "exp.2.t4": "PRODUCT & BUSINESS",
  "exp.3.period": "2023 — 01/07/2026",
  "exp.3.role": "Full Stack Developer",
  "exp.3.company":
    "DITIN — IT Directorate (City of São Cristóvão/SE)",
  "exp.3.desc":
    "Full Stack development across both front-end and back-end of municipal public systems — including Applications Portal, Emprega+, City Hall Portal, Casa Feliz, Transparency Portal, and Cultural Catalog — contributing technical solutions and ideas from conception to final delivery.",
  "exp.4.role": "Freelance Web Developer",
  "exp.4.desc":
    "Built landing pages, CRUD systems, and organized databases for businesses, marking the start of my real-world production deliveries.",
  "exp.4.t2": "CRUD SYSTEMS",
  "exp.4.t3": "DATABASES",
  "skills.title": "My Skills",
  "footer.findMe": "Find me here:",
  "footer.rights": "© 2026 | ALL RIGHTS RESERVED",
};

const EN_HTML = {
  "home.desc": "<span>Full Stack &amp; UI/UX</span> Developer",
  "about.lead":
    "Hi, I'm <strong>Vitor</strong>! I've been coding since age <strong>12</strong> and working in web development since <strong>2021</strong>. Since <strong>2022</strong> I've been shipping real production projects as a freelancer, and in <strong>2023</strong> I began my formal career at <strong>DITIN</strong>.",
};

const EN_ARIA = {
  "header.toggle": "Open menu",
  "header.nav": "Main navigation",
  "projects.filters": "Filter projects by category",
  "footer.email": "Send e-mail",
  "footer.nav": "Footer navigation",
};

export function applyI18n() {
  const resumeConfig = RESUMES[LANG];

  const heroBtn = document.getElementById("hero-cv-btn");
  if (heroBtn) {
    heroBtn.setAttribute("href", resumeConfig.primary.href);
    heroBtn.setAttribute("download", resumeConfig.primary.download);
    const labelEl = heroBtn.querySelector(".home__button-second");
    if (labelEl) labelEl.textContent = resumeConfig.primary.label;
  }

  const footerCvBtn = document.getElementById("footer-cv-btn");
  if (footerCvBtn) {
    footerCvBtn.setAttribute("href", resumeConfig.secondary.href);
    footerCvBtn.setAttribute("download", resumeConfig.secondary.download);
    footerCvBtn.setAttribute("aria-label", resumeConfig.secondary.ariaLabel);
    const labelEl = footerCvBtn.querySelector(".footer__cv-label");
    if (labelEl) labelEl.textContent = resumeConfig.secondary.label;
  }

  if (!IS_EN) return;

  document.documentElement.lang = "en";
  document.title = "Vitor Lima — Full Stack Developer";

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      "Portfolio of Vitor dos Santos Lima — Full Stack, Mobile & UI/UX Developer."
    );
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && key in EN_TEXT) {
      el.textContent = EN_TEXT[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && key in EN_HTML) {
      el.innerHTML = EN_HTML[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && key in EN_ARIA) {
      el.setAttribute("aria-label", EN_ARIA[key]);
    }
  });
}

applyI18n();
