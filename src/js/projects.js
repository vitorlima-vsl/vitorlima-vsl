import {
  EMGETIS_CATEGORIES,
  EMGETIS_SITES,
  renderEmgetisBanner,
} from "./emgetisSites.js";

// Dados dos projetos do portfólio.
// Ordem solicitada: 1-3 destaques principais, 4-6 Portal da Prefeitura, Transparência e Catálogo Cultural (Mapa Cultural),
// seguidos pelos novos projetos em destaque e demais itens do portfólio.
const projects = [
  {
    type: "PORTAL",
    category: "full-stack",
    icon: "fa-window-restore",
    title: "Portal de Aplicações",
    desc: "Portal institucional que apresenta as aplicações desenvolvidas e a equipe da DITIN.",
    tags: ["VUE", "LARAVEL", "TAILWIND", "PHP"],
    img: "img/inomeado.png",
    link: "https://ssa.saocristovao.se.gov.br/",
    featured: true,
  },
  {
    type: "MÓVEL",
    category: "mobile",
    icon: "fa-mobile-screen-button",
    title: "KipperFit",
    desc: "Aplicativo para personal trainers — gestão de alunos, treinos, avaliações e progresso.",
    tags: ["REACT NATIVE", "MOBILE", "TYPESCRIPT"],
    img: "img/kipperfit-web.png",
    link: "https://apps.apple.com/br/app/kipperfit/id6787291011",
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/br/app/kipperfit/id6787291011",
        icon: "fa-brands fa-apple",
      },
      {
        label: "Web page",
        url: "https://vitorlima-vsl.github.io/kipperfit-web/",
        icon: "fa-solid fa-globe",
      },
    ],
    featured: true,
  },
  {
    type: "SITE",
    category: "front-end",
    icon: "fa-briefcase",
    title: "Emprega+",
    desc: "Plataforma de empregos e cursos da cidade de São Cristóvão — front-end e conceito 100% desenvolvidos por mim.",
    tags: ["TAILWIND", "CSS", "HTML", "JAVASCRIPT"],
    img: "img/banco-de-curriculos.png",
    link: "https://empregamais.saocristovao.se.gov.br/",
    featured: true,
  },
  {
    type: "PORTAL",
    category: "full-stack",
    icon: "fa-landmark",
    title: "Portal da Prefeitura",
    desc: "Portal oficial da Prefeitura Municipal de São Cristóvão.",
    tags: ["LARAVEL", "TAILWIND", "PHP"],
    img: "img/portal-prefeitura.png",
    link: "https://www.saocristovao.se.gov.br/",
    featured: true,
  },
  {
    type: "APLICATIVO WEB",
    category: "full-stack",
    icon: "fa-chart-line",
    title: "Transparência",
    desc: "Sistema de transparência dos gastos públicos do município.",
    tags: ["LARAVEL", "JAVASCRIPT", "PHP"],
    img: "img/transparencia.png",
    link: "https://transparencia.saocristovao.se.gov.br/",
    featured: true,
  },
  {
    type: "APLICATIVO WEB",
    category: "full-stack",
    icon: "fa-masks-theater",
    title: "Catálogo Cultural",
    desc: "Mapa Cultural — sistema para catalogar projetos culturais participantes de seleções de eventos em São Cristóvão.",
    tags: ["LARAVEL", "TAILWIND", "PHP"],
    img: "img/catalogo-cultural.png",
    link: "https://mapacultural.saocristovao.se.gov.br/login",
    featured: true,
  },
  {
    type: "REIMAGINAÇÃO",
    category: "front-end",
    icon: "fa-building-columns",
    title: "EMGETIS (Reimaginação)",
    desc: "Estudo 100% Front-End reimaginando o portal institucional e de transparência da EMGETIS.",
    tags: ["REACT", "TAILWIND", "VITE"],
    img: "img/emgetis.png",
    link: "https://margarida-transparencia-gov.vercel.app/",
    featured: true,
  },
  {
    type: "INSTITUCIONAL • EM DEV",
    category: "front-end",
    icon: "fa-graduation-cap",
    title: "Fundação UFS (FUFS)",
    desc: "Site institucional da Fundação UFS (em desenvolvimento) voltado à governança, resoluções e transparência.",
    tags: ["REACT", "CSS", "VITE"],
    img: "img/fundacao-ufs.png",
    link: "https://fundacao-ufs.vercel.app/",
    featured: true,
  },
  {
    type: "APLICATIVO WEB",
    category: "full-stack",
    icon: "fa-cart-shopping",
    title: "E-commerce",
    desc: "Loja virtual em andamento, desenvolvida em conjunto com Anthony Aragão.",
    tags: ["VUE", "LARAVEL", "INERTIA", "PHP"],
    img: "img/e-commerce.png",
    link: "https://github.com/AnthonyAragao/e-commerce",
    featured: true,
  },
  {
    type: "PROGRAMA SOCIAL",
    category: "full-stack",
    icon: "fa-hand-holding-heart",
    title: "Casa Feliz",
    desc: "Programa beneficente desenvolvido na DITIN para apoiar famílias carentes.",
    tags: ["VUE", "LARAVEL", "PHP", "API"],
    img: "img/casa-feliz.png",
    link: "https://casafeliz.saocristovao.se.gov.br/requisitos",
    featured: true,
  },
  {
    type: "APLICATIVO WEB",
    category: "full-stack",
    icon: "fa-file-lines",
    title: "Formulários",
    desc: "Interface reativa integrada a uma API de formulários para automatizar a criação de cadastros.",
    tags: ["VUE", "LARAVEL", "API", "TAILWIND"],
    img: "img/formularios.png",
    link: "https://credenciamentodeambulante.saocristovao.se.gov.br/login",
  },
  {
    type: "FULL STACK",
    category: "full-stack",
    icon: "fa-calendar-days",
    title: "Agenda",
    desc: "Projeto back-end e front-end 100% individual — estudo de banco de dados e Laravel.",
    tags: ["LARAVEL", "TAILWIND", "MYSQL"],
    img: "img/agenda.png",
    link: "https://github.com/vitorlima-vsl/agenda",
  },
  {
    type: "PAINEL",
    category: "front-end",
    icon: "fa-table-columns",
    title: "Dashboard",
    desc: "Modelo base para projetos com tabelas, formulários e gráficos.",
    tags: ["VUE", "TAILWIND"],
    img: "img/dashboard.svg",
    link: "https://github.com/vitorlima-vsl",
  },
  {
    type: "PORTFÓLIO",
    category: "front-end",
    icon: "fa-user-astronaut",
    title: "Vitor Lima — VSL",
    desc: "Meu portfólio pessoal, onde apresento meus projetos, trajetória e habilidades.",
    tags: ["HTML", "CSS", "JAVASCRIPT"],
    img: "img/vitorlima-vsl.png",
    link: "https://vitorlima-vsl.github.io/vitorlima-vsl/",
  },
];

const emgetisFeatured = EMGETIS_SITES.filter((s) => s.emgetisFeatured);
const mainFeatured = projects.filter((p) => p.featured);

const filterCopy = {
  featured: {
    sub: "// MEU TRABALHO",
    title: "Projetos em Destaque",
    text: "Os principais projetos em que atuei diretamente — da DITIN e Ia Grow aos destaques do Governo de Sergipe na EMGETIS.",
  },
  "front-end": {
    sub: "// FRONT-END & UI",
    title: "Projetos Front-End",
    text: "Interfaces, landing pages, reimaginações visuais e sistemas focados em experiência do usuário.",
  },
  "full-stack": {
    sub: "// FULL STACK",
    title: "Projetos Full Stack",
    text: "Aplicações completas integrando front-end, back-end, APIs e banco de dados em produção.",
  },
  mobile: {
    sub: "// MOBILE",
    title: "Projetos Mobile",
    text: "Aplicativos multiplataforma com React Native e foco em experiência nativa.",
  },
  emgetis: {
    sub: "// EMGETIS • GOVERNO DE SERGIPE",
    title: "Sites Desenvolvidos na EMGETIS",
    text: "Sistemas e portais oficiais do Estado de Sergipe — incluindo o Gol da Gente e os 40 órgãos sob o domínio .se.gov.br.",
  },
  all: {
    sub: "// PORTFÓLIO COMPLETO",
    title: "Todos os Projetos",
    text: "Todos os projetos individuais, em equipe e o catálogo completo de portais estaduais da EMGETIS.",
  },
};

function projectCard(p, index, defaultLabel = "VER PROJETO") {
  const num = String(index + 1).padStart(2, "0");
  const tags = p.tags.map((t) => `<span>${t}</span>`).join("");
  const links = p.links ?? [
    { label: defaultLabel, url: p.link, icon: "fa-solid fa-play" },
  ];

  const actions = links
    .map(
      (l) => `
    <a
      href="${l.url}"
      target="_blank"
      rel="noopener"
      class="project__button${links.length > 1 ? " project__button--multi" : ""}"
      aria-label="${l.label} — ${p.title}"
      title="${l.label}"
    >
      <div class="project__button-square"></div>
      <i class="${l.icon}" aria-hidden="true"></i>
      <span>${l.label.toUpperCase()}</span>
    </a>
  `
    )
    .join("");

  const media = p.id
    ? `<div class="project__img project__img--banner">${renderEmgetisBanner(p.id)}</div>`
    : `<div class="project__img"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>`;

  return `
    <article class="project__card${links.length > 1 ? " project__card--multi" : ""}" data-category="${p.category}">
      <div class="project__header">
        <div class="project__type">
          <span>${num}</span>
          <span>${p.type}</span>
        </div>
        <div class="project__icon" aria-hidden="true">
          <i class="fa-solid ${p.icon}"></i>
        </div>
      </div>

      ${media}

      <div class="project__text">
        <div class="project__title">${p.title}</div>
        <p class="project__desc">${p.desc}</p>
        <div class="project__tags">${tags}</div>
      </div>

      <div class="project__actions">${actions}</div>
    </article>
  `;
}

const section = document.getElementById("projetos");
const grid = document.querySelector(".project__grid");
const subsection = document.querySelector(".project__subsection");
const introSub = document.querySelector(".project__intro-sub");
const introTitle = document.querySelector(".project__intro-title");
const introText = document.querySelector(".project__intro-text");
const filterButtons = document.querySelectorAll(".project__filter");
const moreBtn = document.querySelector(".project__more-btn");
const moreBtnText = moreBtn?.querySelector(".home__button-second");

const state = {
  filter: "featured", // "featured" | "front-end" | "full-stack" | "mobile" | "emgetis" | "all"
  emgetisArea: "Todos",
};

function updateCounts() {
  const counts = {
    featured: mainFeatured.length + emgetisFeatured.length,
    "front-end": projects.filter((p) => p.category === "front-end").length,
    "full-stack":
      projects.filter((p) => p.category === "full-stack").length +
      emgetisFeatured.length,
    mobile: projects.filter((p) => p.category === "mobile").length,
    emgetis: EMGETIS_SITES.length,
    all: projects.length + EMGETIS_SITES.length,
  };

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const badge = btn.querySelector(".project__filter-count");
    if (badge && key in counts) {
      badge.textContent = String(counts[key]);
    }
  });
}

function renderEmgetisSubfilters() {
  return `
    <div class="project__subfilters" role="group" aria-label="Filtrar portais EMGETIS por área">
      ${EMGETIS_CATEGORIES.map((area) => {
        const count =
          area === "Todos"
            ? EMGETIS_SITES.length
            : EMGETIS_SITES.filter((s) => s.area === area).length;
        const active = area === state.emgetisArea;
        return `
          <button
            type="button"
            class="project__subfilter${active ? " project__subfilter--active" : ""}"
            data-emgetis-area="${area}"
            aria-pressed="${String(active)}"
          >
            <span>${area}</span>
            <span class="project__subfilter-count">(${count})</span>
          </button>`;
      }).join("")}
    </div>
  `;
}

function renderEmgetisCatalogBlock(eyebrow, title, text) {
  const filteredSites =
    state.emgetisArea === "Todos"
      ? EMGETIS_SITES
      : EMGETIS_SITES.filter((s) => s.area === state.emgetisArea);

  return `
    <div class="project__subintro">
      <span class="project__subintro-eyebrow">${eyebrow}</span>
      <h3 class="project__subintro-title">${title}</h3>
      <p class="project__subintro-text">${text}</p>
      ${renderEmgetisSubfilters()}
    </div>
    <div class="project__grid">
      ${filteredSites.map((s, idx) => projectCard(s, idx, "ACESSAR PORTAL")).join("")}
    </div>
  `;
}

function renderProjects() {
  if (!grid || !subsection) return;

  const copy = filterCopy[state.filter] || filterCopy.featured;
  if (introSub) introSub.textContent = copy.sub;
  if (introTitle) introTitle.textContent = copy.title;
  if (introText) introText.textContent = copy.text;

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const isActive = key === state.filter;
    btn.classList.toggle("project__filter--active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (state.filter === "featured") {
    grid.innerHTML = mainFeatured
      .map((p, idx) => projectCard(p, idx))
      .join("");
    subsection.hidden = false;
    subsection.innerHTML = `
      <div class="project__subintro">
        <span class="project__subintro-eyebrow">// DESTAQUES EMGETIS</span>
        <h3 class="project__subintro-title">Destaques do Governo de Sergipe</h3>
        <p class="project__subintro-text">
          Três projetos de grande impacto desenvolvidos e mantidos pela EMGETIS — incluindo o Gol da Gente e dois dos maiores órgãos do Estado.
        </p>
      </div>
      <div class="project__grid">
        ${emgetisFeatured
          .map((s, idx) => projectCard(s, idx, "ACESSAR PORTAL"))
          .join("")}
      </div>
    `;
    if (moreBtn && moreBtnText) {
      moreBtn.setAttribute("data-action", "show-emgetis");
      moreBtnText.textContent = `VER TODOS OS ${EMGETIS_SITES.length} PORTAIS EMGETIS`;
    }
    return;
  }

  if (state.filter === "emgetis") {
    grid.innerHTML = emgetisFeatured
      .map((s, idx) => projectCard(s, idx, "ACESSAR PORTAL"))
      .join("");
    subsection.hidden = false;
    subsection.innerHTML = renderEmgetisCatalogBlock(
      "// CATÁLOGO COMPLETO .SE.GOV.BR",
      "Todos os Portais EMGETIS",
      "Explore os 41 sistemas e portais oficiais filtrando por área de atuação do Estado."
    );
    if (moreBtn && moreBtnText) {
      moreBtn.setAttribute("data-action", "show-featured");
      moreBtnText.textContent = "VOLTAR AOS DESTAQUES";
    }
    return;
  }

  if (state.filter === "all") {
    grid.innerHTML = projects.map((p, idx) => projectCard(p, idx)).join("");
    subsection.hidden = false;
    subsection.innerHTML = renderEmgetisCatalogBlock(
      "// EMGETIS • GOVERNO DE SERGIPE",
      "Portais Oficiais Desenvolvidos na EMGETIS",
      "Catálogo dos 41 portais estaduais sob o domínio .se.gov.br e o programa Gol da Gente."
    );
    if (moreBtn && moreBtnText) {
      moreBtn.setAttribute("data-action", "show-featured");
      moreBtnText.textContent = "VOLTAR AOS DESTAQUES";
    }
    return;
  }

  // Front-End, Full Stack ou Mobile
  subsection.hidden = true;
  subsection.innerHTML = "";

  const list =
    state.filter === "full-stack"
      ? [
          ...projects.filter((p) => p.category === "full-stack"),
          ...emgetisFeatured,
        ]
      : projects.filter((p) => p.category === state.filter);

  grid.innerHTML = list
    .map((p, idx) => projectCard(p, idx, p.id ? "ACESSAR PORTAL" : "VER PROJETO"))
    .join("");

  if (moreBtn && moreBtnText) {
    moreBtn.setAttribute("data-action", "show-featured");
    moreBtnText.textContent = "VOLTAR AOS DESTAQUES";
  }
}

function scrollToProjects() {
  if (!section) return;
  const offset =
    parseFloat(getComputedStyle(section).scrollMarginTop) || 120;
  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextFilter = btn.getAttribute("data-filter") || "featured";
    state.filter = nextFilter;
    if (nextFilter === "emgetis" || nextFilter === "all") {
      state.emgetisArea = "Todos";
    }
    renderProjects();
  });
});

if (subsection) {
  subsection.addEventListener("click", (event) => {
    const areaBtn = event.target.closest("[data-emgetis-area]");
    if (!areaBtn) return;
    state.emgetisArea = areaBtn.getAttribute("data-emgetis-area") || "Todos";
    renderProjects();
  });
}

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    const action = moreBtn.getAttribute("data-action");
    if (action === "show-emgetis") {
      state.filter = "emgetis";
      state.emgetisArea = "Todos";
    } else {
      state.filter = "featured";
    }
    renderProjects();
    scrollToProjects();
  });
}

updateCounts();
renderProjects();
