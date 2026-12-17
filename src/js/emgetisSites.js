import { IS_EN } from "./i18n.js";

// Catálogo de sistemas e portais oficiais da EMGETIS (Governo de Sergipe)
// Fonte de dados e identidades visuais em CSS/SVG baseadas no projeto Transparencias.

const EMGETIS_SITES_PT = [
  {
    id: "gol-da-gente",
    type: "MÓVEL • EMGETIS",
    category: "mobile",
    area: "Ciência, Educação & Cultura",
    icon: "fa-mobile-screen-button",
    title: "Gol da Gente",
    desc: "Aplicativo e plataforma oficial do Governo de Sergipe (SEEL / EMGETIS) para troca de notas fiscais por ingressos digitais via QR Code em eventos esportivos, integrado ao Gov.br.",
    tags: ["MOBILE", "GOV.BR", "WEB & APP"],
    link: "https://play.google.com/store/apps/details?id=br.emgetis.goldagente&hl=pt_BR",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=br.emgetis.goldagente&hl=pt_BR",
        icon: "fa-brands fa-google-play",
      },
      {
        label: "Portal",
        url: "https://goldagente.se.gov.br/",
        icon: "fa-solid fa-globe",
      },
    ],
    emgetisFeatured: true,
  },
  {
    id: "expresso-3",
    type: "EMGETIS • E-MAIL",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-envelope-open-text",
    title: "Expresso 3",
    desc: "Nova geração do sistema corporativo de e-mail e comunicação oficial da EMGETIS para órgãos e servidores do Governo de Sergipe.",
    tags: ["FULL STACK", "E-MAIL", "CORPORATIVO"],
    link: "https://emgetis.se.gov.br/expresso-livre/",
    emgetisFeatured: true,
    includeInFullStack: true,
  },
  {
    id: "keycloak",
    type: "EMGETIS • IDENTIDADE",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-key",
    title: "Keycloak — SSO Estadual",
    desc: "Plataforma de gerenciamento de identidade, autenticação única (SSO) e controle de acesso integrada aos sistemas corporativos da EMGETIS.",
    tags: ["KEYCLOAK", "SSO", "SEGURANÇA"],
    internal: true,
    emgetisFeatured: true,
    includeInFullStack: true,
  },
  {
    id: "ses",
    type: "SAÚDE • SERGIPE",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-heart-pulse",
    title: "SES — Secretaria de Saúde",
    desc: "Portal oficial da Secretaria de Estado da Saúde de Sergipe — 1.8M+ visualizações, 14.000+ publicações e serviços integrados ao SUS.",
    tags: ["1.8M+ ACESSOS", "100% SUS", "SAÚDE"],
    link: "https://saude.se.gov.br/",
    emgetisFeatured: true,
    includeInFullStack: true,
  },
  {
    id: "ldap",
    type: "EMGETIS • DIRETÓRIO",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-network-wired",
    title: "LDAP — Diretório Corporativo",
    desc: "Serviço de diretório e integração de usuários, grupos e autenticação centralizada para a infraestrutura e aplicações do Estado.",
    tags: ["LDAP", "INFRA", "AUTENTICAÇÃO"],
    internal: true,
    includeInFullStack: true,
  },
  {
    id: "policia-civil",
    type: "SEGURANÇA • SSP/SE",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-shield-halved",
    title: "Polícia Civil de Sergipe",
    desc: "Portal oficial da Polícia Civil do Estado de Sergipe (SSP/SE) — Delegacia Virtual 24h, Disque-Denúncia 181 e 9.400+ publicações.",
    tags: ["DELEGACIA 24H", "DISQUE 181", "SSP/SE"],
    link: "https://policiacivil.se.gov.br/",
  },
  {
    id: "edoc-sergipe",
    type: "GOVERNO DIGITAL",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-file-signature",
    title: "E-Doc Sergipe",
    desc: "Portal oficial de gestão eletrônica de documentos e processos — 2.5M+ protocolos e 35.000+ servidores em operação 100% sem papel.",
    tags: ["2.5M+ PROTOCOLOS", "35K SERVIDORES", "SEM PAPEL"],
    link: "https://edocsergipe.se.gov.br/",
  },
  {
    id: "portal-contribuinte",
    type: "FAZENDA • TRIBUTOS",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-file-invoice-dollar",
    title: "Portal do Contribuinte",
    desc: "Portal estadual de serviços fiscais e atendimento ao contribuinte — certidões 24h e 800K+ acessos.",
    tags: ["800K+ ACESSOS", "CERTIDÕES 24H", "FISCAL"],
    link: "https://portaldocontribuinte.se.gov.br/",
  },
  {
    id: "pge",
    type: "ADVOCACIA PÚBLICA",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-scale-balanced",
    title: "PGE / SE",
    desc: "Portal institucional da Procuradoria-Geral do Estado de Sergipe — 6.200+ pareceres e 3.800+ publicações.",
    tags: ["JURÍDICO", "6.2K PARECERES", "PGE"],
    link: "https://pge.se.gov.br/",
  },
  {
    id: "cbm",
    type: "BOMBEIROS • SE",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-fire-extinguisher",
    title: "CBM — Bombeiros SE",
    desc: "Corpo de Bombeiros Militar do Estado de Sergipe — prontidão 24h, emergência 193 e 4.200+ publicações.",
    tags: ["EMERGÊNCIA 193", "24H", "CBMSE"],
    link: "https://cbm.se.gov.br/",
  },
  {
    id: "cbm-transparencia",
    type: "TRANSPARÊNCIA • CBM",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-file-circle-check",
    title: "CBM Transparência",
    desc: "Portal da Transparência do Corpo de Bombeiros Militar — 6.800+ arquivos públicos e atualizações contínuas.",
    tags: ["LAI", "6.8K ARQUIVOS", "TRANSPARÊNCIA"],
    link: "https://cbm.se.gov.br/transparencia/",
  },
  {
    id: "acadepol",
    type: "POLÍCIA CIVIL",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-shield",
    title: "Acadepol",
    desc: "Academia de Polícia Civil de Sergipe — 120+ cursos e 4.500+ policiais capacitados em plataforma 100% digital.",
    tags: ["120+ CURSOS", "4.5K POLICIAIS", "DIGITAL"],
    link: "https://acadepol.se.gov.br",
  },
  {
    id: "adema",
    type: "MEIO AMBIENTE",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-leaf",
    title: "ADEMA",
    desc: "Administração Estadual do Meio Ambiente — 15.000+ licenças em todos os 75 municípios sergipanos.",
    tags: ["15K+ LICENÇAS", "75 MUNICÍPIOS", "AMBIENTAL"],
    link: "https://adema.se.gov.br/",
  },
  {
    id: "agrese",
    type: "REGULAÇÃO • SE",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-scale-balanced",
    title: "AGRESE",
    desc: "Agência Reguladora de Serviços Públicos do Estado de Sergipe — 5 câmaras técnicas e 850+ resoluções.",
    tags: ["REGULAÇÃO", "850+ RESOLUÇÕES", "TRANSPARENTE"],
    link: "https://agrese.se.gov.br/",
  },
  {
    id: "bolsa-atleta",
    type: "ESPORTE • SE",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-medal",
    title: "Bolsa Atleta",
    desc: "Programa Estadual de Incentivo ao Esporte — 250+ atletas apoiados em 30+ modalidades esportivas.",
    tags: ["250+ ATLETAS", "30+ MODALIDADES", "ESPORTE"],
    link: "https://bolsaatleta.se.gov.br/",
  },
  {
    id: "cehop",
    type: "OBRAS • HABITAÇÃO",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-city",
    title: "CEHOP",
    desc: "Companhia Estadual de Habitação e Obras Públicas de Sergipe — 900+ obras e 2.400+ editais nos 75 municípios.",
    tags: ["900+ OBRAS", "2.4K EDITAIS", "INFRA"],
    link: "https://cehop.se.gov.br/",
  },
  {
    id: "cides",
    type: "INTELIGÊNCIA • SUS",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-diagram-project",
    title: "CIDES",
    desc: "Centro de Informações e Decisões Estratégicas em Saúde — 80+ painéis BI em tempo real para os 75 municípios.",
    tags: ["80+ PAINÉIS BI", "TEMPO REAL", "SUS"],
    link: "https://cides.se.gov.br/",
  },
  {
    id: "coderse",
    type: "RECURSOS HÍDRICOS",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-droplet",
    title: "Coderse",
    desc: "Companhia de Desenvolvimento Regional de Sergipe — 6 perímetros irrigados e 1.200+ poços.",
    tags: ["1.2K+ POÇOS", "6 PERÍMETROS", "REGIONAL"],
    link: "https://coderse.se.gov.br",
  },
  {
    id: "defesa-civil",
    type: "PROTEÇÃO CIVIL",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-triangle-exclamation",
    title: "Defesa Civil",
    desc: "Superintendência Estadual de Proteção e Defesa Civil — monitoramento 24h e alertas SMS 199 em 75 municípios.",
    tags: ["ALERTA 199", "24H", "75 MUNICÍPIOS"],
    link: "https://defesacivil.se.gov.br/",
  },
  {
    id: "der",
    type: "RODOVIAS • SE",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-road",
    title: "DER / SE",
    desc: "Departamento Estadual de Infraestrutura Rodoviária de Sergipe — 5.400 km de malha viária e 3.500+ publicações.",
    tags: ["5.400KM MALHA", "INFRAESTRUTURA", "RODOVIAS"],
    link: "https://der.se.gov.br/",
  },
  {
    id: "desenvolvese",
    type: "ECONOMIA • SE",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-chart-line",
    title: "Desenvolve-SE",
    desc: "Agência Sergipe de Desenvolvimento Econômico — 180+ investimentos e 1.400+ publicações digitais.",
    tags: ["180+ PROJETOS", "ECONOMIA", "DIGITAL"],
    link: "https://desenvolve.se.gov.br",
  },
  {
    id: "emdagro",
    type: "AGROPECUÁRIA • SE",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-seedling",
    title: "Emdagro",
    desc: "Empresa de Desenvolvimento Agropecuário de Sergipe — 75 escritórios locais e 4.100+ publicações.",
    tags: ["75 ESCRITÓRIOS", "SANIDADE", "AGRO"],
    link: "https://emdagro.se.gov.br/",
  },
  {
    id: "emgetis",
    type: "TECNOLOGIA • TIC",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-server",
    title: "EMGETIS (Oficial)",
    desc: "Portal oficial da Empresa Sergipana de Tecnologia da Informação — 40+ portais governamentais e 99.9% SLA de rede.",
    tags: ["40+ PORTAIS", "99.9% SLA", "TIC"],
    link: "https://emgetis.se.gov.br/",
  },
  {
    id: "fapitec",
    type: "PESQUISA • INOVAÇÃO",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-flask",
    title: "FAPITEC / SE",
    desc: "Fundação de Apoio à Pesquisa e à Inovação Tecnológica de Sergipe — 600+ bolsas CT&I e 150+ editais.",
    tags: ["600+ BOLSAS", "150+ EDITAIS", "CT&I"],
    link: "https://fapitec.se.gov.br/",
  },
  {
    id: "fhs",
    type: "REDE HOSPITALAR",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-hospital",
    title: "FHS",
    desc: "Fundação Hospitalar de Saúde do Estado de Sergipe — 14+ unidades hospitalares e 8.500+ arquivos públicos.",
    tags: ["14+ UNIDADES", "100% SUS", "HOSPITALAR"],
    link: "https://fhs.se.gov.br/",
  },
  {
    id: "funesa",
    type: "EDUCAÇÃO • SAÚDE",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-user-doctor",
    title: "FUNESA",
    desc: "Fundação Estadual de Saúde de Sergipe — 12.000+ profissionais capacitados e 2.900+ publicações.",
    tags: ["12K CAPACITADOS", "100% SUS", "SAÚDE"],
    link: "https://funesa.se.gov.br/",
  },
  {
    id: "funesa-transparencia",
    type: "TRANSPARÊNCIA • SUS",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-file-circle-check",
    title: "FUNESA Transparência",
    desc: "Portal da Transparência da Fundação Estadual de Saúde — 5.400+ arquivos e prestação de contas ativa.",
    tags: ["5.4K ARQUIVOS", "LAI", "TRANSPARÊNCIA"],
    link: "https://funesa.se.gov.br/transparencia/",
  },
  {
    id: "hpm",
    type: "SAÚDE MILITAR",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-kit-medical",
    title: "HPM / SE",
    desc: "Hospital da Polícia Militar do Estado de Sergipe — 20+ clínicas e atendimento 24h.",
    tags: ["20+ CLÍNICAS", "24H", "PMSE"],
    link: "https://hpm.se.gov.br",
  },
  {
    id: "icms-social",
    type: "GESTÃO MUNICIPAL",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-hand-holding-dollar",
    title: "ICMS Social",
    desc: "Programa de Repasse e Indicadores do ICMS Social de Sergipe — 75 municípios acompanhados em 3 eixos sociais.",
    tags: ["75 MUNICÍPIOS", "3 EIXOS", "TRANSPARENTE"],
    link: "http://icmssocial.se.gov.br",
  },
  {
    id: "itps",
    type: "METROLOGIA • CIÊNCIA",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-microscope",
    title: "ITPS",
    desc: "Instituto Tecnológico e de Pesquisas do Estado de Sergipe — 12 laboratórios e 45.000+ laudos Inmetro.",
    tags: ["12 LABS", "45K+ LAUDOS", "INMETRO"],
    link: "https://itps.se.gov.br/",
  },
  {
    id: "observatorio",
    type: "DADOS • ESTATÍSTICA",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-chart-pie",
    title: "Observatório de Sergipe",
    desc: "Estudos, pesquisas e estatística estadual — 75 perfis municipais, dados abertos e 900+ estudos publicados.",
    tags: ["DADOS ABERTOS", "900+ ESTUDOS", "BI"],
    link: "https://observatorio.se.gov.br/",
  },
  {
    id: "olimpiada-ambiental",
    type: "EDUCAÇÃO AMBIENTAL",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-earth-americas",
    title: "Olimpíada Ambiental",
    desc: "Olimpíada Ambiental do Estado de Sergipe — 300+ escolas participantes ao longo de 12+ edições.",
    tags: ["300+ ESCOLAS", "12+ EDIÇÕES", "SUSTENTÁVEL"],
    link: "https://olimpiadaambiental.se.gov.br/",
  },
  {
    id: "pnab",
    type: "CULTURA • SERGIPE",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-masks-theater",
    title: "PNAB Sergipe",
    desc: "Política Nacional Aldir Blanc de Fomento à Cultura em Sergipe — 1.500+ agentes culturais nos 75 municípios.",
    tags: ["1.5K+ AGENTES", "FOMENTO", "CULTURA"],
    link: "https://pnab.se.gov.br",
  },
  {
    id: "policia-cientifica",
    type: "PERÍCIA OFICIAL",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-magnifying-glass",
    title: "Polícia Científica",
    desc: "Coordenadoria-Geral de Perícias de Sergipe — 4 institutos especializados e plantão pericial 24h.",
    tags: ["4 INSTITUTOS", "PERÍCIA 24H", "SSP/SE"],
    link: "https://policiacientifica.se.gov.br/",
  },
  {
    id: "procon",
    type: "DEFESA CONSUMIDOR",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-gavel",
    title: "Procon / SE",
    desc: "Coordenadoria Estadual de Proteção e Defesa do Consumidor — 95% de resolutividade e atendimento gratuito.",
    tags: ["95% RESOLUÇÃO", "GRATUITO", "PROCON"],
    link: "https://procon.se.gov.br/",
  },
  {
    id: "pronese",
    type: "DESENV. RURAL",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-tractor",
    title: "Pronese",
    desc: "Empresa de Desenvolvimento Sustentável do Estado de Sergipe — 400+ comunidades e 1.900+ projetos rurais.",
    tags: ["400+ COMUNIDADES", "1.9K PROJETOS", "RURAL"],
    link: "https://pronese.se.gov.br/",
  },
  {
    id: "renascer",
    type: "SOCIOEDUCATIVO • SE",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-hands-holding-child",
    title: "Fundação Renascer",
    desc: "Atendimento socioeducativo de Sergipe — 6 unidades e 2.100+ publicações institucionais.",
    tags: ["CIDADANIA", "6 UNIDADES", "SOCIAL"],
    link: "https://renascer.se.gov.br/",
  },
  {
    id: "seasic",
    type: "ASSISTÊNCIA SOCIAL",
    category: "full-stack",
    area: "Saúde & Social",
    icon: "fa-people-group",
    title: "SEASIC",
    desc: "Secretaria de Estado da Assistência Social, Inclusão e Cidadania — 75 CRAS/CREAS e 4.600+ publicações.",
    tags: ["75 CRAS/CREAS", "INCLUSÃO", "SOCIAL"],
    link: "https://assistenciasocial.se.gov.br/",
  },
  {
    id: "seagri",
    type: "AGRICULTURA • PESCA",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-wheat-awn",
    title: "SEAGRI",
    desc: "Secretaria de Estado da Agricultura, Desenvolvimento Agrário e da Pesca — fomento rural nos 75 municípios.",
    tags: ["75 MUNICÍPIOS", "FOMENTO RURAL", "AGRO"],
    link: "https://seagri.se.gov.br/",
  },
  {
    id: "sedetec",
    type: "DESENV. • CT&I",
    category: "full-stack",
    area: "Desenvolvimento & Agro",
    icon: "fa-industry",
    title: "SEDETEC",
    desc: "Secretaria de Estado do Desenvolvimento Econômico e da Ciência e Tecnologia — 5 distritos industriais e 3.400+ publicações.",
    tags: ["5 DISTRITOS", "INOVAÇÃO", "CT&I"],
    link: "https://sedetec.se.gov.br/",
  },
  {
    id: "sejuc",
    type: "JUSTIÇA • CIDADANIA",
    category: "full-stack",
    area: "Segurança & Justiça",
    icon: "fa-landmark",
    title: "SEJUC",
    desc: "Secretaria de Estado da Justiça e de Defesa do Consumidor — agendamento 24h e 3.700+ publicações.",
    tags: ["AGENDAMENTO 24H", "ONLINE", "JUSTIÇA"],
    link: "https://sejuc.se.gov.br/",
  },
  {
    id: "serese",
    type: "REPRESENTAÇÃO • DF",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-building-columns",
    title: "SERESE / DF",
    desc: "Secretaria Especial de Representação de Sergipe em Brasília — articulação institucional DF/SE.",
    tags: ["DF / SE", "ARTICULAÇÃO", "INSTITUCIONAL"],
    link: "https://serese.se.gov.br/",
  },
  {
    id: "sergipeprevidencia",
    type: "PREVIDÊNCIA ESTADUAL",
    category: "full-stack",
    area: "Gestão, Infra & Regulação",
    icon: "fa-shield-heart",
    title: "SergipePrevidência",
    desc: "Instituto de Previdência dos Servidores do Estado de Sergipe — 36.000+ segurados em atendimento digital.",
    tags: ["36K+ SEGURADOS", "100% DIGITAL", "PREVIDÊNCIA"],
    link: "https://sergipeprevidencia.se.gov.br/",
  },
  {
    id: "sergipetec",
    type: "PARQUE TECNOLÓGICO",
    category: "full-stack",
    area: "Ciência, Educação & Cultura",
    icon: "fa-microchip",
    title: "SergipeTec",
    desc: "Parque Tecnológico de Sergipe — 50+ empresas e laboratórios de ciência, tecnologia e inovação.",
    tags: ["50+ EMPRESAS", "INOVAÇÃO", "TECH"],
    link: "https://sergipetec.org.br",
  },
];

const EMGETIS_EN = {
  "gol-da-gente": {
    type: "MOBILE • EMGETIS",
    desc: "Official State Government of Sergipe app and platform allowing citizens to exchange tax receipts for QR Code stadium tickets, integrated with Gov.br.",
    tags: ["MOBILE", "GOV.BR", "WEB & APP"],
  },
  "expresso-3": {
    type: "EMGETIS • E-MAIL",
    desc: "Next-generation corporate e-mail and official communication platform by EMGETIS for agencies and civil servants of the State of Sergipe.",
    tags: ["FULL STACK", "E-MAIL", "ENTERPRISE"],
  },
  keycloak: {
    type: "EMGETIS • IDENTITY",
    title: "Keycloak — State SSO",
    desc: "Identity management, Single Sign-On (SSO), and access control platform integrated across EMGETIS enterprise systems.",
    tags: ["KEYCLOAK", "SSO", "SECURITY"],
  },
  ses: {
    type: "HEALTHCARE • SERGIPE",
    title: "SES — State Health Dept.",
    desc: "Official portal of the State Health Department of Sergipe — 1.8M+ views, 14,000+ publications, and SUS-integrated public services.",
    tags: ["1.8M+ VIEWS", "100% SUS", "HEALTHCARE"],
  },
  ldap: {
    type: "EMGETIS • DIRECTORY",
    title: "LDAP — Corporate Directory",
    desc: "Directory service and centralized user, group, and authentication integration for the infrastructure and applications of the State of Sergipe.",
    tags: ["LDAP", "INFRA", "AUTH"],
  },
  "policia-civil": {
    type: "SAFETY • SSP/SE",
    title: "Civil Police of Sergipe",
    desc: "Official portal of the Civil Police of Sergipe (SSP/SE) — 24/7 Virtual Police Station, 181 Tip Line, and 9,400+ publications.",
    tags: ["24/7 STATION", "181 HOTLINE", "SSP/SE"],
  },
  "edoc-sergipe": {
    type: "DIGITAL GOV",
    desc: "Official electronic document and workflow management portal — 2.5M+ records and 35,000+ civil servants running 100% paperless.",
    tags: ["2.5M+ RECORDS", "35K USERS", "PAPERLESS"],
  },
  "portal-contribuinte": {
    type: "FINANCE • TAX",
    title: "Taxpayer Portal",
    desc: "State tax services and taxpayer support portal — 24/7 tax certificates and 800K+ visits.",
    tags: ["800K+ VISITS", "24/7 CERTS", "TAX"],
  },
  pge: {
    type: "STATE ATTORNEY",
    desc: "Official portal of the Office of the Attorney General of Sergipe — 6,200+ legal opinions and 3,800+ publications.",
    tags: ["LEGAL", "6.2K OPINIONS", "PGE"],
  },
  cbm: {
    type: "FIRE DEPT • SE",
    title: "CBM — Fire Dept. SE",
    desc: "Military Fire Department of the State of Sergipe — 24/7 readiness, 193 emergency line, and 4,200+ publications.",
    tags: ["193 EMERGENCY", "24/7", "CBMSE"],
  },
  "cbm-transparencia": {
    type: "TRANSPARENCY • CBM",
    title: "CBM Transparency",
    desc: "Transparency Portal of the Military Fire Department — 6,800+ public records and continuous updates.",
    tags: ["FOIA", "6.8K FILES", "TRANSPARENCY"],
  },
  acadepol: {
    type: "POLICE ACADEMY",
    desc: "Civil Police Academy of Sergipe — 120+ courses and 4,500+ officers trained on a 100% digital platform.",
    tags: ["120+ COURSES", "4.5K OFFICERS", "DIGITAL"],
  },
  adema: {
    type: "ENVIRONMENT",
    desc: "State Environmental Administration — 15,000+ environmental permits across all 75 municipalities of Sergipe.",
    tags: ["15K+ PERMITS", "75 CITIES", "ENVIRONMENT"],
  },
  agrese: {
    type: "REGULATION • SE",
    desc: "Public Services Regulatory Agency of Sergipe — 5 technical chambers and 850+ published resolutions.",
    tags: ["REGULATION", "850+ RULES", "TRANSPARENT"],
  },
  "bolsa-atleta": {
    type: "SPORTS • SE",
    desc: "State Sports Incentive Program — 250+ athletes supported across 30+ sports disciplines.",
    tags: ["250+ ATHLETES", "30+ SPORTS", "SPORTS"],
  },
  cehop: {
    type: "PUBLIC WORKS",
    desc: "State Housing and Public Works Company of Sergipe — 900+ projects and 2,400+ public tenders across 75 municipalities.",
    tags: ["900+ WORKS", "2.4K TENDERS", "INFRA"],
  },
  cides: {
    type: "HEALTH BI • SUS",
    desc: "Strategic Health Information and Decision Center — 80+ real-time BI dashboards serving all 75 municipalities.",
    tags: ["80+ BI PANELS", "REAL-TIME", "SUS"],
  },
  coderse: {
    type: "WATER RESOURCES",
    desc: "Regional Development Company of Sergipe — 6 irrigation perimeters and 1,200+ water wells.",
    tags: ["1.2K+ WELLS", "6 PERIMETERS", "REGIONAL"],
  },
  "defesa-civil": {
    type: "CIVIL DEFENSE",
    title: "Civil Defense SE",
    desc: "State Civil Protection and Defense Superintendence — 24/7 monitoring and 199 SMS alerts across 75 municipalities.",
    tags: ["199 ALERTS", "24/7", "75 CITIES"],
  },
  der: {
    type: "HIGHWAYS • SE",
    desc: "State Highway Infrastructure Department of Sergipe — 5,400 km road network and 3,500+ publications.",
    tags: ["5,400KM ROADS", "INFRASTRUCTURE", "HIGHWAYS"],
  },
  desenvolvese: {
    type: "ECONOMY • SE",
    desc: "Sergipe Economic Development Agency — 180+ investments and 1,400+ digital publications.",
    tags: ["180+ PROJECTS", "ECONOMY", "DIGITAL"],
  },
  emdagro: {
    type: "AGRICULTURE • SE",
    desc: "Agricultural Development Company of Sergipe — 75 local offices and 4,100+ publications.",
    tags: ["75 OFFICES", "SANITATION", "AGRO"],
  },
  emgetis: {
    type: "TECHNOLOGY • IT",
    title: "EMGETIS (Official)",
    desc: "Official portal of the Sergipe State Information Technology Company — 40+ government portals and 99.9% network SLA.",
    tags: ["40+ PORTALS", "99.9% SLA", "IT"],
  },
  fapitec: {
    type: "RESEARCH • R&D",
    desc: "Research and Technological Innovation Support Foundation of Sergipe — 600+ R&D grants and 150+ calls.",
    tags: ["600+ GRANTS", "150+ CALLS", "R&D"],
  },
  fhs: {
    type: "HOSPITAL NETWORK",
    desc: "State Hospital Health Foundation of Sergipe — 14+ hospital units and 8,500+ public records.",
    tags: ["14+ UNITS", "100% SUS", "HOSPITALS"],
  },
  funesa: {
    type: "HEALTH EDUCATION",
    desc: "State Health Foundation of Sergipe — 12,000+ trained professionals and 2,900+ publications.",
    tags: ["12K TRAINED", "100% SUS", "HEALTH"],
  },
  "funesa-transparencia": {
    type: "TRANSPARENCY • SUS",
    title: "FUNESA Transparency",
    desc: "Transparency Portal of the State Health Foundation — 5,400+ files and active public accountability.",
    tags: ["5.4K FILES", "FOIA", "TRANSPARENCY"],
  },
  hpm: {
    type: "MILITARY HEALTH",
    desc: "Military Police Hospital of the State of Sergipe — 20+ medical clinics and 24/7 care.",
    tags: ["20+ CLINICS", "24/7", "PMSE"],
  },
  "icms-social": {
    type: "MUNICIPAL POLICY",
    desc: "Sergipe ICMS Social transfer and indicators program — tracking all 75 municipalities across 3 social pillars.",
    tags: ["75 CITIES", "3 PILLARS", "TRANSPARENT"],
  },
  itps: {
    type: "METROLOGY • LABS",
    desc: "Technological and Research Institute of Sergipe — 12 laboratories and 45,000+ Inmetro reports.",
    tags: ["12 LABS", "45K+ REPORTS", "INMETRO"],
  },
  observatorio: {
    type: "DATA • STATISTICS",
    title: "Sergipe Observatory",
    desc: "State studies, research, and statistics — 75 municipal profiles, open data, and 900+ published reports.",
    tags: ["OPEN DATA", "900+ STUDIES", "BI"],
  },
  "olimpiada-ambiental": {
    type: "ENVIRONMENTAL ED.",
    title: "Environmental Olympiad",
    desc: "State Environmental Olympiad of Sergipe — 300+ participating schools across 12+ editions.",
    tags: ["300+ SCHOOLS", "12+ EDITIONS", "SUSTAINABILITY"],
  },
  pnab: {
    type: "CULTURE • SERGIPE",
    desc: "Aldir Blanc National Cultural Funding Policy in Sergipe — 1,500+ cultural agents across 75 municipalities.",
    tags: ["1.5K+ AGENTS", "FUNDING", "CULTURE"],
  },
  "policia-cientifica": {
    type: "FORENSICS • SE",
    title: "Forensic Police",
    desc: "General Forensics Coordination of Sergipe — 4 specialized institutes and 24/7 forensic duty.",
    tags: ["4 INSTITUTES", "24/7 FORENSICS", "SSP/SE"],
  },
  procon: {
    type: "CONSUMER RIGHTS",
    desc: "State Consumer Protection Coordination — 95% resolution rate and free public assistance.",
    tags: ["95% RESOLVED", "FREE", "PROCON"],
  },
  pronese: {
    type: "RURAL DEV.",
    desc: "Sustainable Development Company of Sergipe — 400+ communities and 1,900+ rural projects.",
    tags: ["400+ COMMUNITIES", "1.9K PROJECTS", "RURAL"],
  },
  renascer: {
    type: "YOUTH WELFARE",
    title: "Renascer Foundation",
    desc: "Socio-educational support services of Sergipe — 6 operational units and 2,100+ institutional publications.",
    tags: ["CITIZENSHIP", "6 UNITS", "SOCIAL"],
  },
  seasic: {
    type: "SOCIAL ASSISTANCE",
    desc: "State Secretariat of Social Assistance, Inclusion, and Citizenship — 75 CRAS/CREAS centers and 4,600+ publications.",
    tags: ["75 CENTERS", "INCLUSION", "SOCIAL"],
  },
  seagri: {
    type: "AGRICULTURE • SE",
    desc: "State Secretariat of Agriculture, Agrarian Development, and Fisheries — rural support across 75 municipalities.",
    tags: ["75 CITIES", "RURAL SUPPORT", "AGRO"],
  },
  sedetec: {
    type: "ECONOMIC DEV.",
    desc: "State Secretariat of Economic Development, Science, and Technology — 5 industrial districts and 3,400+ publications.",
    tags: ["5 DISTRICTS", "INNOVATION", "R&D"],
  },
  sejuc: {
    type: "JUSTICE • RIGHTS",
    desc: "State Secretariat of Justice and Consumer Defense — 24/7 online scheduling and 3,700+ publications.",
    tags: ["24/7 BOOKING", "ONLINE", "JUSTICE"],
  },
  serese: {
    type: "BRASÍLIA OFFICE",
    desc: "Special Secretariat representing the State of Sergipe in Brasília — institutional DF/SE coordination.",
    tags: ["DF / SE", "COORDINATION", "INSTITUTIONAL"],
  },
  sergipeprevidencia: {
    type: "STATE PENSION",
    desc: "Social Security Institute for Civil Servants of Sergipe — 36,000+ insured members served digitally.",
    tags: ["36K+ INSURED", "100% DIGITAL", "PENSION"],
  },
  sergipetec: {
    type: "TECH PARK",
    desc: "Sergipe Technology Park — 50+ companies and laboratories driving science, technology, and innovation.",
    tags: ["50+ COMPANIES", "INNOVATION", "TECH"],
  },
};

export const EMGETIS_SITES = IS_EN
  ? EMGETIS_SITES_PT.map((site) => ({
      ...site,
      ...(EMGETIS_EN[site.id] || {}),
    }))
  : EMGETIS_SITES_PT;

const TRICOLOR = `
  <div class="eb__tricolor" aria-hidden="true">
    <span></span><span></span><span></span>
  </div>
`;

const ESCUDO_POLICIA_CIVIL = `
  <svg viewBox="0 0 120 148" width="58" height="72" class="eb__svg" aria-hidden="true">
    <path d="M60 4 L76 14 L96 10 L102 26 L114 36 L104 54 C104 82 114 96 110 116 C104 130 82 138 60 145 C38 138 16 130 10 116 C6 96 16 82 16 54 L6 36 L18 26 L24 10 L44 14 Z" fill="#bfa25a" stroke="#231f20" stroke-width="2.5"/>
    <path d="M22 26 Q60 12 98 26 L94 44 Q60 30 26 44 Z" fill="#c9ad66" stroke="#231f20" stroke-width="1.8"/>
    <text x="60" y="34" text-anchor="middle" fill="#18181b" font-size="13.5" font-weight="900" font-family="Arial, sans-serif" letter-spacing="1">POLÍCIA</text>
    <circle cx="60" cy="72" r="26" fill="#008037" stroke="#231f20" stroke-width="1.6"/>
    <polygon points="60,47 66,64 84,64 69,75 75,92 60,81 45,92 51,75 36,64 54,64" fill="#ffde00" stroke="#008037" stroke-width="0.8"/>
    <circle cx="60" cy="73" r="10.5" fill="#003893"/>
    <circle cx="60" cy="67" r="1.4" fill="#ffffff"/>
    <circle cx="55" cy="72" r="1.4" fill="#ffffff"/>
    <circle cx="65" cy="72" r="1.4" fill="#ffffff"/>
    <circle cx="57" cy="78" r="1.4" fill="#ffffff"/>
    <circle cx="63" cy="78" r="1.4" fill="#ffffff"/>
    <path d="M24 102 Q60 114 96 102 L92 120 Q60 132 28 120 Z" fill="#c9ad66" stroke="#231f20" stroke-width="1.8"/>
    <text x="60" y="120" text-anchor="middle" fill="#18181b" font-size="14" font-weight="900" font-family="Arial, sans-serif" letter-spacing="1.2">CIVIL</text>
    <text x="60" y="137" text-anchor="middle" fill="#18181b" font-size="9.5" font-weight="900" font-family="Arial, sans-serif">SE</text>
  </svg>
`;

export function renderEmgetisBanner(id) {
  switch (id) {
    case "gol-da-gente":
      return `
        <div class="eb eb--gol-da-gente">
          <div class="eb__glow" style="background:linear-gradient(125deg,transparent 46%,rgba(255,255,255,0.16) 49%,rgba(255,255,255,0.22) 51%,transparent 54%);"></div>
          <div class="eb__ticket">
            <svg viewBox="0 0 64 64" width="46" height="46" class="eb__svg" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#0f2b5e" stroke-width="2"/>
              <polygon points="32,18 44,27 39,41 25,41 20,27" fill="#ffb400"/>
              <polygon points="32,4 40,12 24,12" fill="#008acb"/>
              <polygon points="56,22 48,26 52,38 59,34" fill="#7bb52c"/>
              <polygon points="8,22 16,26 12,38 5,34" fill="#7bb52c"/>
              <polygon points="22,56 26,46 38,46 42,56" fill="#008acb"/>
            </svg>
            <div class="eb__body">
              <div class="eb__title eb__title--lg eb__title--italic" style="letter-spacing:0.04em;">GOL</div>
              <div class="eb__sub eb__sub--caps" style="margin-top:1px;color:#ffffff;font-size:10px;letter-spacing:0.14em;">DA GENTE</div>
              <div class="eb__ticket-stripe" aria-hidden="true">
                <span style="background:#008acb;"></span>
                <span style="background:#7bb52c;"></span>
                <span style="background:#ffb400;"></span>
              </div>
              <div class="eb__sub" style="margin-top:4px;font-size:8px;letter-spacing:0.1em;text-transform:uppercase;color:#fde68a;">SEEL · GOVERNO DE SERGIPE</div>
            </div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "expresso-3":
      return `
        <div class="eb eb--expresso-3">
          <div class="eb__glow" style="background:radial-gradient(circle at 22% 50%,rgba(56,189,248,0.22),transparent 65%);"></div>
          <div class="eb__box eb__box--glass" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <rect x="6" y="11" width="36" height="26" rx="4" fill="none" stroke="#ffffff" stroke-width="2.8"/>
              <path d="M8 14 L24 26 L40 14" fill="none" stroke="#ffb400" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="eb__body">
            <span class="eb__pill eb__pill--sky">CORREIO CORPORATIVO</span>
            <div class="eb__title">EXPRESSO <span class="eb__accent-gold">3</span></div>
            <div class="eb__sub">Sistema de E-mail · EMGETIS</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "keycloak":
      return `
        <div class="eb eb--keycloak">
          <div class="eb__glow" style="background:radial-gradient(circle at 24% 50%,rgba(56,189,248,0.22),transparent 65%);"></div>
          <svg viewBox="0 0 64 64" width="54" height="54" class="eb__svg" aria-hidden="true">
            <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#0f294a" stroke="#38bdf8" stroke-width="2.5"/>
            <circle cx="27" cy="28" r="8" fill="none" stroke="#ffb400" stroke-width="3.2"/>
            <path d="M33 34 L45 46 M41 42 L46 37 M37 38 L42 33" fill="none" stroke="#ffb400" stroke-width="3.2" stroke-linecap="round"/>
          </svg>
          <div class="eb__body">
            <span class="eb__pill eb__pill--sky">IAM · SINGLE SIGN-ON</span>
            <div class="eb__title">KEYCLOAK</div>
            <div class="eb__sub">Identidade &amp; Acesso · EMGETIS</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "ldap":
      return `
        <div class="eb eb--ldap">
          <div class="eb__glow" style="background:radial-gradient(circle at 24% 50%,rgba(123,181,44,0.2),transparent 65%);"></div>
          <div class="eb__box eb__box--emerald" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <rect x="18" y="6" width="12" height="9" rx="2" fill="#ffb400"/>
              <rect x="6" y="32" width="11" height="9" rx="2" fill="#38bdf8"/>
              <rect x="19" y="32" width="11" height="9" rx="2" fill="#7bb52c"/>
              <rect x="32" y="32" width="11" height="9" rx="2" fill="#38bdf8"/>
              <path d="M24 15 V24 M11 24 H37 M11 24 V32 M24 24 V32 M37 24 V32" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="eb__body">
            <span class="eb__pill eb__pill--emerald">DIRETÓRIO CORPORATIVO</span>
            <div class="eb__title">LDAP</div>
            <div class="eb__sub">Autenticação &amp; Usuários · EMGETIS</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "acadepol":
      return `
        <div class="eb eb--acadepol">
          <div class="eb__glow" style="background:radial-gradient(circle at 25% 50%,rgba(191,162,90,0.16),transparent 65%);"></div>
          ${ESCUDO_POLICIA_CIVIL}
          <div class="eb__body">
            <div class="eb__title" style="letter-spacing:0.12em;">ACADEPOL</div>
            <div class="eb__sub">Academia de Polícia Civil<br/>de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "policia-civil":
      return `
        <div class="eb eb--policia-civil">
          ${ESCUDO_POLICIA_CIVIL}
          <div class="eb__body">
            <span class="eb__pill eb__pill--gold">SSP · SERGIPE</span>
            <div class="eb__title">POLÍCIA CIVIL</div>
            <div class="eb__sub">Polícia Judiciária do Estado</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "policia-cientifica":
      return `
        <div class="eb eb--policia-cientifica">
          <svg viewBox="0 0 110 136" width="54" height="68" class="eb__svg" aria-hidden="true">
            <path d="M55 4 L78 16 L96 12 L104 30 C92 56 104 82 96 106 C84 122 68 128 55 133 C42 128 26 122 14 106 C6 82 18 56 6 30 L14 12 L32 16 Z" fill="#d4b24c" stroke="#1e293b" stroke-width="2.5"/>
            <path d="M22 30 Q55 18 88 30 L85 44 Q55 32 25 44 Z" fill="#1e3a8a"/>
            <text x="55" y="36" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="900">POLÍCIA</text>
            <circle cx="55" cy="68" r="18" fill="none" stroke="#1e3a8a" stroke-width="2"/>
            <ellipse cx="55" cy="68" rx="18" ry="7" fill="none" stroke="#b91c1c" stroke-width="1.8" transform="rotate(30 55 68)"/>
            <ellipse cx="55" cy="68" rx="18" ry="7" fill="none" stroke="#047857" stroke-width="1.8" transform="rotate(-30 55 68)"/>
            <circle cx="55" cy="68" r="3.5" fill="#1e3a8a"/>
            <path d="M20 96 Q55 108 90 96 L86 112 Q55 124 24 112 Z" fill="#1e3a8a"/>
            <text x="55" y="110" text-anchor="middle" fill="#ffffff" font-size="9.2" font-weight="900">CIENTÍFICA</text>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--sm">POLÍCIA<br/>CIENTÍFICA</div>
            <div class="eb__sub" style="color:#fde68a;">Perícia Oficial · Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "cbm":
      return `
        <div class="eb eb--cbm">
          <div class="eb__glow" style="background:radial-gradient(circle at 25% 50%,rgba(251,191,36,0.22),transparent 65%);"></div>
          <img src="img/orgaos/cbm.svg" alt="" width="58" height="58" class="eb__img" loading="lazy" />
          <div class="eb__body">
            <span class="eb__pill eb__pill--amber">EMERGÊNCIA 193</span>
            <div class="eb__title">CBM / SE</div>
            <div class="eb__sub" style="color:#fee2e2;">Corpo de Bombeiros Militar<br/>do Estado de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "cbm-transparencia":
      return `
        <div class="eb eb--cbm-transparencia">
          <img src="img/orgaos/cbm.svg" alt="" width="54" height="54" class="eb__img" loading="lazy" />
          <div class="eb__body">
            <span class="eb__pill eb__pill--emerald">LAI · TRANSPARÊNCIA</span>
            <div class="eb__title eb__title--sm">TRANSPARÊNCIA<br/><span class="eb__accent-gold">CBMSE</span></div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "defesa-civil":
      return `
        <div class="eb eb--defesa-civil">
          <div class="eb__dc-badge" aria-hidden="true">
            <div class="eb__dc-bar">DEFESA CIVIL</div>
            <svg viewBox="0 0 60 44" width="56" height="38">
              <path d="M12 16 L24 8 L58 8 L58 16 L28 16 L18 24 Z" fill="#f97316"/>
              <path d="M48 28 L36 36 L2 36 L2 28 L32 28 L42 20 Z" fill="#f97316"/>
              <polygon points="30,13 40,31 20,31" fill="#1e3a8a"/>
            </svg>
            <div class="eb__dc-bar">SERGIPE</div>
          </div>
          <div class="eb__body">
            <div class="eb__title eb__title--sm">DEFESA CIVIL</div>
            <div class="eb__sub" style="color:#fed7aa;">Proteção e Defesa Civil<br/>do Estado de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "hpm":
      return `
        <div class="eb eb--hpm">
          <svg viewBox="0 0 80 80" width="58" height="58" class="eb__svg" aria-hidden="true">
            <rect x="28" y="6" width="24" height="68" rx="3" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
            <rect x="6" y="28" width="68" height="24" rx="3" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
            <path d="M24 22 L56 22 L56 44 C56 54 40 62 40 62 C40 62 24 54 24 44 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
            <path d="M25 23 L40 23 L40 42 L25 42 Z" fill="#15803d"/>
            <path d="M40 23 L55 23 L55 42 L40 42 Z" fill="#eab308"/>
            <path d="M40 42 L55 42 C55 51 40 58 40 58 Z" fill="#1e3a8a"/>
            <circle cx="40" cy="40" r="7" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
          </svg>
          <div class="eb__body">
            <span class="eb__pill eb__pill--red">SAÚDE MILITAR · PMSE</span>
            <div class="eb__title">HPM / SE</div>
            <div class="eb__sub">Hospital da Polícia Militar<br/>do Estado de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "adema":
      return `
        <div class="eb eb--adema">
          <div class="eb__box eb__box--white" aria-hidden="true">
            <svg viewBox="0 0 64 52" width="44" height="36">
              <circle cx="32" cy="24" r="16" fill="#0d6efd"/>
              <path d="M34 10 Q40 6 44 10 L54 11 L42 13 Q38 18 40 24 Q36 30 26 36 C30 26 36 20 34 10 Z" fill="#ffffff"/>
              <path d="M20 44 Q26 28 38 22 Q32 32 20 44 Z" fill="#16a34a"/>
              <path d="M22 36 Q28 24 36 20 Q30 28 22 36 Z" fill="#eab308"/>
            </svg>
            <span style="font-size:10px;font-weight:900;color:#0d5c91;line-height:1;">adema</span>
          </div>
          <div class="eb__body">
            <span class="eb__pill eb__pill--emerald">MEIO AMBIENTE</span>
            <div class="eb__title">ADEMA</div>
            <div class="eb__sub">Administração Estadual<br/>do Meio Ambiente</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "agrese":
      return `
        <div class="eb eb--agrese">
          <svg viewBox="0 0 72 72" width="56" height="56" class="eb__svg" aria-hidden="true">
            <circle cx="36" cy="36" r="30" fill="#ffffff" fill-opacity="0.1" stroke="#ffb400" stroke-width="3" stroke-dasharray="10 5"/>
            <circle cx="36" cy="36" r="21" fill="#008acb" stroke="#ffffff" stroke-width="2"/>
            <path d="M25 42 L36 22 L47 42 Z" fill="none" stroke="#7bb52c" stroke-width="3.5" stroke-linejoin="round"/>
            <circle cx="36" cy="36" r="5" fill="#ffb400"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title">AGRESE</div>
            <div class="eb__sub">Agência Reguladora de Serviços<br/>Públicos de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "bolsa-atleta":
      return `
        <div class="eb eb--bolsa-atleta">
          <svg viewBox="0 0 76 76" width="58" height="58" class="eb__svg" aria-hidden="true">
            <circle cx="38" cy="38" r="32" fill="#0f3d8a"/>
            <circle cx="38" cy="28" r="18" fill="#ffb400"/>
            <path d="M38 70 A32 32 0 0 0 66 26 Q54 52 38 70 Z" fill="#22c55e"/>
            <circle cx="38" cy="22" r="6.5" fill="#ffffff"/>
            <path d="M14 42 Q36 30 56 14 Q52 46 30 68 Q36 46 14 42 Z" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title">BOLSA<br/>ATLETA</div>
            <div class="eb__sub eb__sub--caps" style="color:#fde68a;letter-spacing:0.2em;">SERGIPE</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "cehop":
      return `
        <div class="eb eb--col eb--cehop">
          <div class="eb__title eb__title--xl eb__title--italic">CEHOP</div>
          <div class="eb__divider-gold" aria-hidden="true"></div>
          <div class="eb__sub eb__sub--caps">Companhia Estadual de Habitação e Obras Públicas</div>
          ${TRICOLOR}
        </div>`;

    case "cides":
      return `
        <div class="eb eb--col eb--cides">
          <svg viewBox="0 0 220 92" width="196" height="82" class="eb__svg" aria-hidden="true">
            <line x1="24" y1="56" x2="110" y2="14" stroke="#94a3b8" stroke-width="1" opacity="0.55"/>
            <line x1="60" y1="26" x2="160" y2="26" stroke="#94a3b8" stroke-width="1" opacity="0.55"/>
            <line x1="60" y1="26" x2="196" y2="56" stroke="#94a3b8" stroke-width="1" opacity="0.55"/>
            <line x1="160" y1="26" x2="24" y2="56" stroke="#94a3b8" stroke-width="1" opacity="0.55"/>
            <path d="M18 76 L24 54 Q60 22 110 14 Q160 22 196 54 L202 76" fill="none" stroke="url(#cidesGrad)" stroke-width="6" stroke-linecap="round"/>
            <defs>
              <linearGradient id="cidesGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stop-color="#22c55e"/>
                <stop offset="35%" stop-color="#f97316"/>
                <stop offset="65%" stop-color="#ef4444"/>
                <stop offset="100%" stop-color="#eab308"/>
              </linearGradient>
            </defs>
            <circle cx="24" cy="54" r="6" fill="#22c55e"/><circle cx="24" cy="54" r="3" fill="#fff"/>
            <circle cx="62" cy="26" r="6.5" fill="#f97316"/><circle cx="62" cy="26" r="3" fill="#fff"/>
            <circle cx="110" cy="14" r="7" fill="#ef4444"/><circle cx="110" cy="14" r="3.2" fill="#fff"/>
            <circle cx="158" cy="26" r="6.5" fill="#f97316"/><circle cx="158" cy="26" r="3" fill="#fff"/>
            <circle cx="196" cy="54" r="6" fill="#eab308"/><circle cx="196" cy="54" r="3" fill="#fff"/>
            <text x="110" y="64" text-anchor="middle" fill="#ffffff" font-size="34" font-weight="900">CIDES</text>
            <text x="110" y="80" text-anchor="middle" fill="#bae6fd" font-size="8.5" font-weight="700">Decisões Estratégicas em Saúde · CIEGES SE</text>
          </svg>
          ${TRICOLOR}
        </div>`;

    case "coderse":
      return `
        <div class="eb eb--coderse">
          <svg viewBox="0 0 64 82" width="46" height="60" class="eb__svg" aria-hidden="true">
            <path d="M32 4 C32 4 6 36 6 54 A26 26 0 0 0 58 54 C58 36 32 4 32 4 Z" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5"/>
            <path d="M32 6 L32 78 A25 25 0 0 0 57 54 C57 36 32 6 32 6 Z" fill="#0ea5e9"/>
            <circle cx="32" cy="50" r="12" fill="#facc15"/>
            <path d="M8 58 Q22 48 36 62 L32 78 A25 25 0 0 1 8 58 Z" fill="#16a34a"/>
            <path d="M24 66 Q42 52 56 58 A25 25 0 0 1 24 78 Z" fill="#84cc16"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--lg eb__title--italic">CODERSE</div>
            <div class="eb__sub eb__sub--caps">Companhia de Desenvolvimento<br/>Regional de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "der":
      return `
        <div class="eb eb--der">
          <svg viewBox="0 0 80 86" width="54" height="60" class="eb__svg" aria-hidden="true">
            <path d="M36 6 L36 42 L20 42 A14 14 0 1 0 36 56 L36 48" fill="none" stroke="#fefce8" stroke-width="8" stroke-linecap="square"/>
            <path d="M46 78 L46 34 A14 14 0 1 1 60 48 L46 48" fill="none" stroke="#fefce8" stroke-width="8" stroke-linecap="square"/>
            <text x="18" y="80" fill="#ffffff" font-size="11" font-weight="900">DER</text>
            <text x="54" y="80" fill="#ffffff" font-size="11" font-weight="900">SE</text>
          </svg>
          <div class="eb__body">
            <div class="eb__title">DER / SE</div>
            <div class="eb__sub">Infraestrutura Rodoviária<br/>do Estado de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "desenvolvese":
      return `
        <div class="eb eb--col eb--desenvolvese">
          <div style="display:flex;align-items:center;gap:8px;position:relative;z-index:2;">
            <svg viewBox="0 0 44 40" width="34" height="30" aria-hidden="true">
              <path d="M6 6 L22 6 A14 14 0 0 1 22 34 L6 34 Z" fill="none" stroke="#ffffff" stroke-width="3.5"/>
              <path d="M12 11 L21 11 A9 9 0 0 1 21 29 L12 29 Z" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
            </svg>
            <span class="eb__title" style="font-size:18px;letter-spacing:0.08em;">ESENVOLVE-SE</span>
          </div>
          <div class="eb__sub">Agência Sergipe de Desenvolvimento</div>
          ${TRICOLOR}
        </div>`;

    case "edoc-sergipe":
      return `
        <div class="eb eb--edoc-sergipe">
          <svg viewBox="0 0 64 64" width="52" height="52" class="eb__svg" aria-hidden="true">
            <path d="M12 38 A22 22 0 0 1 46 12" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="5 3"/>
            <path d="M18 46 A16 16 0 0 1 48 20" fill="none" stroke="#7dd3fc" stroke-width="3.5" stroke-dasharray="4 3"/>
            <circle cx="36" cy="36" r="16" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <text x="36" y="39" text-anchor="middle" fill="#ffffff" font-size="6.5" font-weight="900">PORVIR</text>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--lg" style="border-top:1px solid rgba(56,189,248,0.5);border-bottom:1px solid rgba(56,189,248,0.5);padding:2px 0;">e-doc</div>
            <div class="eb__sub eb__sub--caps eb__title--italic" style="letter-spacing:0.26em;color:#bae6fd;">SERGIPE</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "emdagro":
      return `
        <div class="eb eb--emdagro">
          <div class="eb__body">
            <div class="eb__title eb__title--lg eb__title--italic">EMDAGRO</div>
            <div class="eb__sub eb__sub--caps eb__title--italic">Empresa de Desenvolvimento<br/>Agropecuário de Sergipe</div>
          </div>
          <svg viewBox="0 0 68 58" width="54" height="46" class="eb__svg" aria-hidden="true">
            <circle cx="34" cy="20" r="14" fill="#facc15"/>
            <path d="M4 54 Q22 36 28 32 L24 54 Z" fill="#16a34a"/>
            <path d="M26 54 L30 32 L38 32 L42 54 Z" fill="#84cc16"/>
            <path d="M44 54 L40 32 Q48 36 64 54 Z" fill="#16a34a"/>
          </svg>
          ${TRICOLOR}
        </div>`;

    case "emgetis":
      return `
        <div class="eb eb--col eb--emgetis">
          <img src="img/orgaos/emgetis.avif" alt="EMGETIS" width="176" height="72" class="eb__img eb__img--white" loading="lazy" />
          ${TRICOLOR}
        </div>`;

    case "fapitec":
      return `
        <div class="eb eb--fapitec">
          <svg viewBox="0 0 68 68" width="54" height="54" class="eb__svg" aria-hidden="true">
            <circle cx="34" cy="34" r="26" fill="none" stroke="#facc15" stroke-width="6" stroke-dasharray="10 4"/>
            <path d="M12 20 A26 26 0 0 0 20 56" fill="none" stroke="#16a34a" stroke-width="7" stroke-dasharray="10 4"/>
            <circle cx="34" cy="34" r="19" fill="#1e1b6e"/>
            <circle cx="34" cy="23" r="2" fill="#ffffff"/>
            <circle cx="34" cy="43" r="2.2" fill="#ffffff"/>
            <circle cx="24" cy="32" r="2" fill="#ffffff"/>
            <circle cx="43" cy="30" r="2" fill="#ffffff"/>
            <circle cx="39" cy="37" r="1.4" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title">FAPITEC<span class="eb__accent-sky">|</span>SE</div>
            <div class="eb__sub eb__sub--caps">Fundação de Apoio à Pesquisa<br/>e à Inovação Tecnológica</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "fhs":
      return `
        <div class="eb eb--fhs">
          <svg viewBox="0 0 64 64" width="50" height="50" class="eb__svg" aria-hidden="true">
            <path d="M10 12 L28 10 L26 28 L8 30 Z" fill="#ffffff"/>
            <path d="M34 9 L54 6 L50 26 L32 28 Z" fill="#ffffff"/>
            <path d="M8 34 L25 33 L24 52 L10 50 Z" fill="#ffffff"/>
            <path d="M32 32 L49 30 L46 54 L30 52 Z" fill="#ffffff"/>
            <circle cx="29" cy="30" r="8" fill="#21519c"/>
            <circle cx="29" cy="30" r="5" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--sm">Fundação<br/>Hospitalar<br/>de Saúde</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "funesa":
    case "funesa-transparencia": {
      const petals = [0, 45, 90, 135, 180, 225, 270, 315]
        .map(
          (deg) =>
            `<path d="M32 32 Q26 16 36 8 Q32 20 34 28 Z" fill="#ffffff" transform="rotate(${deg} 32 32)"/>`
        )
        .join("");
      const badge =
        id === "funesa-transparencia"
          ? `<span class="eb__pill eb__pill--emerald">PORTAL TRANSPARÊNCIA</span>`
          : "";
      return `
        <div class="eb eb--funesa">
          <svg viewBox="0 0 64 64" width="50" height="50" class="eb__svg" aria-hidden="true">${petals}</svg>
          <div class="eb__body">
            ${badge}
            <div class="eb__title eb__title--lg eb__title--italic">FUNESA</div>
            <div class="eb__sub">Fundação Estadual de Saúde</div>
          </div>
          ${TRICOLOR}
        </div>`;
    }

    case "icms-social":
      return `
        <div class="eb eb--icms-social">
          <svg viewBox="0 0 72 68" width="56" height="54" class="eb__svg" aria-hidden="true">
            <path d="M36 60 C16 46 6 32 10 18 C14 6 28 6 36 16 C44 6 58 6 62 18 C66 32 56 46 36 60 Z" fill="none" stroke="#22c55e" stroke-width="7"/>
            <path d="M36 16 C44 6 58 6 62 18 C66 32 56 46 36 60" fill="none" stroke="#38bdf8" stroke-width="7"/>
            <circle cx="25" cy="27" r="4.5" fill="#22c55e"/><path d="M19 44 Q25 33 31 44 Z" fill="#22c55e"/>
            <circle cx="47" cy="27" r="4.5" fill="#38bdf8"/><path d="M41 44 Q47 33 53 44 Z" fill="#38bdf8"/>
            <circle cx="36" cy="31" r="5" fill="#facc15"/><path d="M29 52 Q36 38 43 52 Z" fill="#facc15"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--sm eb__title--italic" style="color:#bae6fd;letter-spacing:0.18em;">ICMS</div>
            <div class="eb__title eb__title--lg eb__accent-gold">SOCIAL</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "itps":
      return `
        <div class="eb eb--itps">
          <div class="eb__body">
            <div class="eb__title eb__title--xl" style="letter-spacing:-0.03em;">itps</div>
            <div class="eb__sub">Instituto Tecnológico e de Pesquisas<br/>do Estado de Sergipe</div>
          </div>
          <div class="eb__inmetro" aria-hidden="true">
            <span style="font-size:12px;font-weight:900;line-height:1;">I</span>
            <span style="font-size:7px;font-weight:700;letter-spacing:0.08em;margin-top:2px;">INMETRO</span>
            <span style="font-size:6px;color:#bae6fd;text-transform:uppercase;">Órgão Delegado</span>
          </div>
          ${TRICOLOR}
        </div>`;

    case "observatorio":
      return `
        <div class="eb eb--observatorio">
          <svg viewBox="0 0 72 72" width="54" height="54" class="eb__svg" aria-hidden="true">
            <path d="M12 38 A24 24 0 0 1 36 12" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
            <path d="M36 60 A24 24 0 0 1 12 38" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
            <path d="M60 36 A24 24 0 0 1 36 60" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
            <polygon points="44,8 58,22 40,26" fill="#38bdf8"/>
            <path d="M28 26 L36 30 L42 36 L34 48 L28 46 L26 36 Z" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title" style="font-size:18px;">Observatório</div>
            <div class="eb__sub" style="font-size:14px;color:#bae6fd;">de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "olimpiada-ambiental":
      return `
        <div class="eb eb--olimpiada-ambiental">
          <div class="eb__title eb__title--xl eb__accent-gold">XII</div>
          <div class="eb__body">
            <div class="eb__title eb__title--sm eb__accent-sky">OLIMPÍADA</div>
            <div class="eb__title eb__title--sm eb__accent-lime">AMBIENTAL</div>
            <div class="eb__sub" style="color:#d1fae5;font-size:8.5px;">Educação Sustentável · Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "pge":
      return `
        <div class="eb eb--pge">
          <div class="eb__box eb__box--gold" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <line x1="24" y1="8" x2="24" y2="40" stroke="#fbbf24" stroke-width="3"/>
              <line x1="10" y1="16" x2="38" y2="16" stroke="#fbbf24" stroke-width="2.5"/>
              <path d="M10 16 L6 28 L14 28 Z" fill="#fbbf24"/>
              <path d="M38 16 L34 28 L42 28 Z" fill="#fbbf24"/>
              <rect x="16" y="38" width="16" height="3.5" rx="1.5" fill="#fbbf24"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title eb__title--sm">PROCURADORIA-GERAL<br/>DO ESTADO</div>
            <div class="eb__sub eb__sub--caps" style="color:#fde68a;letter-spacing:0.16em;">PGE · SERGIPE</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "pnab":
      return `
        <div class="eb eb--col eb--pnab">
          <div class="eb__sub eb__sub--caps" style="color:#f9a8d4;font-size:8px;letter-spacing:0.14em;margin-top:0;">POLÍTICA NACIONAL ALDIR BLANC</div>
          <div class="eb__title eb__title--xl" style="display:flex;gap:3px;">
            <span class="eb__accent-sky">P</span><span class="eb__accent-gold">N</span><span style="color:#fb7185;">A</span><span class="eb__accent-green">B</span>
          </div>
          <div class="eb__title eb__title--sm" style="letter-spacing:0.22em;">SERGIPE</div>
          ${TRICOLOR}
        </div>`;

    case "portal-contribuinte":
      return `
        <div class="eb eb--portal-contribuinte">
          <div class="eb__box eb__box--white" style="width:52px;height:52px;" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="36" height="36">
              <path d="M8 32 L18 22 L26 28 L38 14" fill="none" stroke="#008acb" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="38" cy="14" r="4" fill="#7bb52c"/>
              <rect x="8" y="38" width="32" height="4" rx="2" fill="#ffb400"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title eb__title--sm">PORTAL DO<br/><span class="eb__accent-gold">CONTRIBUINTE</span></div>
            <div class="eb__sub eb__sub--caps">PGE · Regularização Fiscal</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "procon":
      return `
        <div class="eb eb--procon">
          <svg viewBox="0 0 58 64" width="44" height="50" class="eb__svg" aria-hidden="true">
            <path d="M12 10 L32 10 A16 16 0 0 1 32 42 L20 42" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
            <path d="M26 30 A14 14 0 0 0 26 56" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
            <circle cx="24" cy="22" r="4" fill="#ffffff"/>
            <circle cx="26" cy="42" r="4" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title eb__title--lg">Procon</div>
            <div class="eb__sub" style="border-bottom:1px solid rgba(255,255,255,0.55);padding-bottom:3px;font-size:8.5px;">Coordenadoria Estadual de Proteção<br/>e Defesa do Consumidor</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "pronese":
      return `
        <div class="eb eb--pronese">
          <svg viewBox="0 0 68 68" width="52" height="52" class="eb__svg" aria-hidden="true">
            <circle cx="34" cy="34" r="30" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"/>
            <circle cx="34" cy="38" r="24" fill="#f59e0b"/>
            <circle cx="32" cy="42" r="20" fill="#16a34a"/>
            <path d="M20 58 L20 26 L36 26 A11 11 0 0 1 36 48 L28 48 L28 58 Z" fill="#ffffff"/>
            <circle cx="34" cy="37" r="4.5" fill="#15803d"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title">PRONESE</div>
            <div class="eb__sub eb__sub--caps">Desenvolvimento Sustentável<br/>do Estado de Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "renascer":
      return `
        <div class="eb eb--renascer">
          <svg viewBox="0 0 68 68" width="54" height="54" class="eb__svg" aria-hidden="true">
            <polygon points="34,2 36,12 32,12" fill="#facc15"/>
            <polygon points="16,8 22,16 18,18" fill="#facc15"/>
            <polygon points="52,8 46,16 50,18" fill="#facc15"/>
            <polygon points="6,22 14,26 12,30" fill="#facc15"/>
            <polygon points="62,22 54,26 56,30" fill="#facc15"/>
            <circle cx="34" cy="38" r="22" fill="#f59e0b" stroke="#fde047" stroke-width="2"/>
            <circle cx="27" cy="30" r="4.5" fill="#1e3a8a"/>
            <path d="M18 24 Q27 36 40 38 L32 56 L26 44 L22 56 L22 36 Z" fill="#1e3a8a"/>
            <circle cx="42" cy="35" r="4" fill="#0284c7"/>
            <path d="M32 36 Q42 38 48 46 L44 56 L40 46 L36 56 Z" fill="#0284c7"/>
          </svg>
          <div class="eb__body">
            <div class="eb__sub" style="margin-top:0;font-size:11px;">Fundação</div>
            <div class="eb__title eb__title--lg" style="font-weight:700;">Renascer</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "seasic":
      return `
        <div class="eb eb--seasic">
          <div class="eb__box eb__box--glass" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <circle cx="24" cy="15" r="5" fill="#ffb400"/>
              <circle cx="14" cy="20" r="4" fill="#7bb52c"/>
              <circle cx="34" cy="20" r="4" fill="#38bdf8"/>
              <path d="M10 36 Q24 24 38 36" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title">SEASIC</div>
            <div class="eb__sub eb__sub--caps">Assistência Social,<br/>Inclusão e Cidadania</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "ses":
      return `
        <div class="eb eb--ses">
          <svg viewBox="0 0 56 56" width="50" height="50" class="eb__svg" aria-hidden="true">
            <rect x="20" y="6" width="16" height="44" rx="3" fill="#38bdf8"/>
            <rect x="6" y="20" width="44" height="16" rx="3" fill="#38bdf8"/>
            <path d="M10 28 L20 28 L24 18 L30 38 L34 28 L46 28" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="eb__body">
            <span class="eb__pill eb__pill--sky">SAÚDE ESTADUAL · SUS</span>
            <div class="eb__title">SES / SAÚDE</div>
            <div class="eb__sub">Secretaria de Estado da Saúde</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "seagri":
      return `
        <div class="eb eb--seagri">
          <div class="eb__box eb__box--emerald" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <circle cx="32" cy="14" r="6" fill="#ffb400"/>
              <path d="M12 36 Q14 18 32 18 Q30 36 12 36 Z" fill="#7bb52c"/>
              <path d="M12 36 L26 24" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title">SEAGRI</div>
            <div class="eb__sub eb__sub--caps">Agricultura, Desenv. Agrário<br/>e da Pesca · Sergipe</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "sedetec":
      return `
        <div class="eb eb--sedetec">
          <div class="eb__box eb__box--gold" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <circle cx="24" cy="24" r="14" fill="none" stroke="#ffb400" stroke-width="3.5" stroke-dasharray="6 3"/>
              <path d="M16 30 L22 22 L27 26 L34 16" fill="none" stroke="#7bb52c" stroke-width="3.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title">SEDETEC</div>
            <div class="eb__sub eb__sub--caps">Desenvolvimento Econômico,<br/>Ciência e Tecnologia</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "sejuc":
      return `
        <div class="eb eb--sejuc">
          <div class="eb__box eb__box--glass" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <path d="M24 6 L38 12 L38 24 C38 34 24 42 24 42 C24 42 10 34 10 24 L10 12 Z" fill="none" stroke="#ffb400" stroke-width="3"/>
              <line x1="24" y1="14" x2="24" y2="34" stroke="#ffffff" stroke-width="2.5"/>
              <line x1="16" y1="20" x2="32" y2="20" stroke="#ffffff" stroke-width="2.5"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title">SEJUC</div>
            <div class="eb__sub eb__sub--caps">Secretaria de Estado da Justiça<br/>e de Defesa do Consumidor</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "serese":
      return `
        <div class="eb eb--serese">
          <div class="eb__box eb__box--glass" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="32" height="32">
              <path d="M10 38 Q22 24 14 10" fill="none" stroke="#ffb400" stroke-width="3" stroke-linecap="round"/>
              <path d="M38 38 Q26 24 34 10" fill="none" stroke="#ffb400" stroke-width="3" stroke-linecap="round"/>
              <line x1="8" y1="38" x2="40" y2="38" stroke="#ffffff" stroke-width="2.5"/>
            </svg>
          </div>
          <div class="eb__body">
            <div class="eb__title">SERESE <span class="eb__accent-gold" style="font-size:13px;">/ DF</span></div>
            <div class="eb__sub eb__sub--caps">Representação de Sergipe<br/>em Brasília</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "sergipeprevidencia":
      return `
        <div class="eb eb--sergipeprevidencia">
          <svg viewBox="0 0 64 64" width="50" height="50" class="eb__svg" aria-hidden="true">
            <circle cx="32" cy="32" r="26" fill="#ffffff"/>
            <path d="M10 26 Q28 12 52 28 L52 44 Q32 28 10 38 Z" fill="#21519c"/>
            <circle cx="23" cy="27" r="3" fill="#ffffff"/>
            <rect x="20" y="31" width="6" height="12" rx="2" fill="#ffffff"/>
            <circle cx="32" cy="31" r="2.5" fill="#ffffff"/>
            <rect x="29.5" y="34.5" width="5" height="9" rx="1.5" fill="#ffffff"/>
            <circle cx="41" cy="28" r="3" fill="#ffffff"/>
            <rect x="38" y="32" width="6" height="12" rx="2" fill="#ffffff"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title">SERGIPE</div>
            <div class="eb__sub eb__sub--caps" style="font-size:12px;letter-spacing:0.12em;color:#ffffff;">PREVIDÊNCIA</div>
          </div>
          ${TRICOLOR}
        </div>`;

    case "sergipetec":
    default:
      return `
        <div class="eb eb--sergipetec">
          <svg viewBox="0 0 68 68" width="52" height="52" class="eb__svg" aria-hidden="true">
            <ellipse cx="34" cy="34" rx="20" ry="29" fill="none" stroke="#22c55e" stroke-width="3.5" transform="rotate(-12 34 34)"/>
            <ellipse cx="34" cy="34" rx="29" ry="20" fill="none" stroke="#38bdf8" stroke-width="3.5" transform="rotate(18 34 34)"/>
            <circle cx="34" cy="36" r="16" fill="none" stroke="#facc15" stroke-width="3.5"/>
            <circle cx="14" cy="36" r="4.5" fill="#22c55e"/>
            <circle cx="34" cy="14" r="4.5" fill="#38bdf8"/>
            <circle cx="50" cy="38" r="3.5" fill="#facc15"/>
          </svg>
          <div class="eb__body">
            <div class="eb__title"><span class="eb__accent-sky">Sergipe</span><span class="eb__accent-green">Tec</span></div>
            <div class="eb__sub">Sergipe Parque Tecnológico</div>
          </div>
          ${TRICOLOR}
        </div>`;
  }
}
