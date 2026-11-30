import { EMGETIS_SITES, renderEmgetisBanner } from "./emgetisSites.js";

// Projetos principais do portfólio.
// Ordem: 1-3 destaques originais, 4-6 Portal da Prefeitura, Transparência e Catálogo Cultural (Mapa Cultural),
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

// Destaques gerais: 10 principais + Gol da Gente, Expresso 3, Keycloak e SES (Saúde)
const emgetisFeaturedOrder = ["gol-da-gente", "expresso-3", "keycloak", "ses"];
const emgetisFeatured = emgetisFeaturedOrder
  .map((id) => EMGETIS_SITES.find((s) => s.id === id))
  .filter(Boolean);

const featuredList = [...projects.filter((p) => p.featured), ...emgetisFeatured];
const fullStackEmgetis = EMGETIS_SITES.filter((s) => s.includeInFullStack);

const filterCopy = {
  featured: {
    sub: "// MEU TRABALHO",
    title: "Projetos em Destaque",
    text: "Uma seleção dos projetos em que tive participação mais ativa nas escolhas e implementações.",
  },
  "front-end": {
    sub: "// FRONT-END & UI",
    title: "Projetos Front-End",
    text: "Interfaces, landing pages, reimaginações visuais e sistemas focados em experiência do usuário.",
  },
  "full-stack": {
    sub: "// FULL STACK",
    title: "Projetos Full Stack",
    text: "Aplicações completas integrando front-end, back-end, APIs, autenticação e banco de dados.",
  },
  mobile: {
    sub: "// MOBILE",
    title: "Projetos Mobile",
    text: "Aplicativos multiplataforma com React Native e foco em experiência nativa.",
  },
  emgetis: {
    sub: "// EMGETIS • GOVERNO DE SERGIPE",
    title: "Projetos EMGETIS",
    text: "Sistemas corporativos (Expresso 3, Keycloak, LDAP), Gol da Gente e portais oficiais do Estado de Sergipe.",
  },
  all: {
    sub: "// PORTFÓLIO COMPLETO",
    title: "Todos os Projetos",
    text: "Todos os projetos nos quais participei — individuais, em equipe e portais estaduais da EMGETIS.",
  },
};

function projectCard(p, index) {
  const num = String(index + 1).padStart(2, "0");
  const tags = p.tags.map((t) => `<span>${t}</span>`).join("");

  let actions = "";
  if (p.internal) {
    actions = `
      <span class="project__internal">
        <i class="fa-solid fa-lock" aria-hidden="true"></i>
        SISTEMA INTERNO • EMGETIS
      </span>
    `;
  } else {
    const defaultLabel = p.id ? "ACESSAR PORTAL" : "VER PROJETO";
    const links = p.links ?? [
      { label: defaultLabel, url: p.link, icon: "fa-solid fa-play" },
    ];

    actions = links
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
  }

  const media = p.id
    ? `<div class="project__img project__img--banner">${renderEmgetisBanner(p.id)}</div>`
    : `<div class="project__img"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>`;

  const isMulti = !p.internal && p.links && p.links.length > 1;

  return `
    <article class="project__card${isMulti ? " project__card--multi" : ""}" data-category="${p.category}">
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
const introSub = document.querySelector(".project__intro-sub");
const introTitle = document.querySelector(".project__intro-title");
const introText = document.querySelector(".project__intro-text");
const filterButtons = document.querySelectorAll(".project__filter");
const moreWrap = document.querySelector(".project__more");
const moreBtn = document.querySelector(".project__more-btn");
const moreBtnText = moreBtn?.querySelector(".home__button-second");

const INITIAL_LIMIT = 3;
let activeFilter = "featured";
let expanded = false;

const expandLabels = {
  featured: "MOSTRAR TODOS OS DESTAQUES",
  "front-end": "MOSTRAR TODOS FRONT-END",
  "full-stack": "MOSTRAR TODOS FULL STACK",
  mobile: "MOSTRAR TODOS MOBILE",
  emgetis: "MOSTRAR TODOS EMGETIS",
  all: "VER TODOS OS PROJETOS",
};

function getListByFilter(filter) {
  switch (filter) {
    case "featured":
      return featuredList;
    case "front-end":
      return projects.filter((p) => p.category === "front-end");
    case "full-stack":
      return [
        ...projects.filter((p) => p.category === "full-stack"),
        ...fullStackEmgetis,
      ];
    case "mobile":
      return [
        ...projects.filter((p) => p.category === "mobile"),
        ...EMGETIS_SITES.filter((s) => s.category === "mobile"),
      ];
    case "emgetis":
      return EMGETIS_SITES;
    case "all":
      return [...projects, ...EMGETIS_SITES];
    default:
      return featuredList;
  }
}

function updateCounts() {
  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const badge = btn.querySelector(".project__filter-count");
    if (badge && key) {
      badge.textContent = String(getListByFilter(key).length);
    }
  });
}

function renderProjects() {
  if (!grid) return;

  const fullList = getListByFilter(activeFilter);
  const hasMore = fullList.length > INITIAL_LIMIT;
  const visibleList =
    expanded || !hasMore ? fullList : fullList.slice(0, INITIAL_LIMIT);

  grid.innerHTML = visibleList.map(projectCard).join("");

  const copy = filterCopy[activeFilter] || filterCopy.featured;
  if (introSub) introSub.textContent = copy.sub;
  if (introTitle) introTitle.textContent = copy.title;
  if (introText) introText.textContent = copy.text;

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const isActive = key === activeFilter;
    btn.classList.toggle("project__filter--active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (moreWrap && moreBtn && moreBtnText) {
    moreWrap.hidden = !hasMore;
    if (hasMore) {
      if (expanded) {
        moreBtn.setAttribute("data-action", "collapse");
        moreBtnText.textContent = "MOSTRAR MENOS";
      } else {
        moreBtn.setAttribute("data-action", "expand");
        const label = expandLabels[activeFilter] || "MOSTRAR TODOS";
        moreBtnText.textContent = `${label} (${fullList.length})`;
      }
    }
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
    activeFilter = btn.getAttribute("data-filter") || "featured";
    expanded = false;
    renderProjects();
  });
});

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    const action = moreBtn.getAttribute("data-action");
    if (action === "expand") {
      expanded = true;
      renderProjects();
    } else {
      expanded = false;
      renderProjects();
      scrollToProjects();
    }
  });
}

updateCounts();
renderProjects();
