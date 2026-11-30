// Dados dos projetos do portfólio.
// Classificados por categoria (front-end, full-stack, mobile) conforme currículo e stack.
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
    type: "REIMAGINAÇÃO",
    category: "front-end",
    icon: "fa-building-columns",
    title: "EMGETIS (Reimaginação)",
    desc: "Estudo 100% Front-End reimaginando o portal institucional e de transparência da EMGETIS.",
    tags: ["REACT", "TAILWIND", "VITE"],
    img: "img/emgetis.png",
    link: "https://margarida-transparencia-gov.vercel.app/",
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
  },
  {
    type: "LANDING PAGE",
    category: "front-end",
    icon: "fa-globe",
    title: "Zdoc",
    desc: "Proposta de nova landing page para a Zdoc, empresa de tecnologia de Sergipe.",
    tags: ["VUE", "TAILWIND", "TYPESCRIPT"],
    img: "img/zdoc.png",
    link: "https://zdoc-vitorlima-vsls-projects.vercel.app/",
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
  },
  {
    type: "APLICATIVO WEB",
    category: "full-stack",
    icon: "fa-masks-theater",
    title: "Catálogo Cultural",
    desc: "Sistema para catalogar projetos culturais participantes de seleções de eventos em São Cristóvão.",
    tags: ["LARAVEL", "TAILWIND", "PHP"],
    img: "img/catalogo-cultural.png",
    link: "https://mapacultural.saocristovao.se.gov.br/login",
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

const featuredOrder = ["Portal de Aplicações", "KipperFit", "Emprega+"];

const filterCopy = {
  featured: {
    sub: "// MEU TRABALHO",
    title: "Projetos em Destaque",
    text: "Uma seleção dos projetos em que tive participação mais ativa nas escolhas e implementações.",
  },
  all: {
    sub: "// PORTFÓLIO COMPLETO",
    title: "Todos os Projetos",
    text: "Projetos nos quais participei — alguns em equipe, outros 100% individuais.",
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
};

function projectCard(p, index) {
  const num = String(index + 1).padStart(2, "0");
  const tags = p.tags.map((t) => `<span>${t}</span>`).join("");
  const links = p.links ?? [
    { label: "VER PROJETO", url: p.link, icon: "fa-solid fa-play" },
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

      <div class="project__img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
      </div>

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
const moreBtn = document.querySelector(".project__more-btn");
const moreBtnText = moreBtn?.querySelector(".home__button-second");

const state = {
  mode: "featured", // "featured" | "all"
  filter: "all", // "all" | "front-end" | "full-stack" | "mobile"
};

function updateCounts() {
  const counts = {
    all: projects.length,
    "front-end": projects.filter((p) => p.category === "front-end").length,
    "full-stack": projects.filter((p) => p.category === "full-stack").length,
    mobile: projects.filter((p) => p.category === "mobile").length,
  };

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const badge = btn.querySelector(".project__filter-count");
    if (badge && key in counts) {
      badge.textContent = String(counts[key]);
    }
  });
}

function getVisibleProjects() {
  if (state.filter !== "all") {
    return projects.filter((p) => p.category === state.filter);
  }
  if (state.mode === "featured") {
    return featuredOrder
      .map((title) => projects.find((p) => p.title === title))
      .filter(Boolean);
  }
  return projects;
}

function renderProjects() {
  if (!grid) return;

  const list = getVisibleProjects();
  grid.innerHTML = list.map(projectCard).join("");

  const copyKey =
    state.filter !== "all"
      ? state.filter
      : state.mode === "featured"
        ? "featured"
        : "all";
  const copy = filterCopy[copyKey];

  if (introSub) introSub.textContent = copy.sub;
  if (introTitle) introTitle.textContent = copy.title;
  if (introText) introText.textContent = copy.text;

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const isActive = key === state.filter;
    btn.classList.toggle("project__filter--active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (moreBtn && moreBtnText) {
    if (state.filter !== "all") {
      moreBtn.setAttribute("data-action", "show-all");
      moreBtnText.textContent = `VER TODOS OS PROJETOS (${projects.length})`;
    } else if (state.mode === "featured") {
      moreBtn.setAttribute("data-action", "show-all");
      moreBtnText.textContent = `VER TODOS OS PROJETOS (${projects.length})`;
    } else {
      moreBtn.setAttribute("data-action", "show-featured");
      moreBtnText.textContent = "VOLTAR AOS DESTAQUES";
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
    const nextFilter = btn.getAttribute("data-filter") || "all";

    if (nextFilter === "all") {
      state.filter = "all";
      state.mode = "all";
    } else {
      state.filter = nextFilter;
      state.mode = "all";
    }

    renderProjects();
  });
});

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    const action = moreBtn.getAttribute("data-action");
    if (action === "show-all") {
      state.mode = "all";
      state.filter = "all";
    } else {
      state.mode = "featured";
      state.filter = "all";
    }
    renderProjects();
    scrollToProjects();
  });
}

updateCounts();
renderProjects();
