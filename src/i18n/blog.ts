import type { Locale } from "../lib/i18n";

export interface BlogTranslation {
  // Page meta
  title: string;
  description: string;
  // Hub page
  hubEyebrow: string;
  hubEyebrowShort: string;
  hubHeadline: string;
  hubSub: string;
  // Categories
  filterLabel: string;
  allCategories: string;
  categoryCareer: string;
  categoryCalculators: string;
  categoryFreelancing: string;
  categoryComparisons: string;
  categoryDecisionMaking: string;
  // Post list
  readMore: string;
  minRead: string;
  postsFound: string;
  // Pagination
  prev: string;
  next: string;
  pageOf: string;
  // Sidebar CTA
  sidebarCtaTitle: string;
  sidebarCtaText: string;
  sidebarCtaLabel: string;
  // Featured badge
  featuredLabel: string;
  // Post page
  backToBlog: string;
  publishedOn: string;
  // Inline CTA
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  // More from blog heading
  moreFromBlog: string;
  // Sidebar free tool badge
  freeTool: string;
  // Share
  shareLabel: string;
  copyLinkLabel: string;
  copiedLabel: string;
  tooltipCopyLink: string;
  tooltipLinkCopied: string;
  // Author
  byLine: string;
}

export const blogTranslations: Record<Locale, BlogTranslation> = {
  en: {
    title: "Financial Planning Blog | Easeful",
    description:
      "Expert guides on financial runway, burn rate, career transitions, and making confident money decisions.",
    hubEyebrow: "Guides for your next financial decision",
    hubEyebrowShort: "Decision guides",
    hubHeadline: "Financial Planning Guides",
    hubSub:
      "Expert guides to help you calculate your runway, understand your burn rate, and make confident career moves.",
    filterLabel: "Filter by topic",
    allCategories: "All",
    categoryCareer: "Career Transition",
    categoryCalculators: "Calculators & Tools",
    categoryFreelancing: "Freelancing",
    categoryComparisons: "Comparisons",
    categoryDecisionMaking: "Spending Decisions",
    readMore: "Read more",
    minRead: "min read",
    postsFound: "articles",
    prev: "Previous",
    next: "Next",
    pageOf: "of",
    sidebarCtaTitle: "Calculate your runway",
    sidebarCtaText: "Free financial planning tool. No sign-up required.",
    sidebarCtaLabel: "Try free",
    featuredLabel: "Featured",
    backToBlog: "Back to Blog",
    publishedOn: "Published",
    ctaTitle: "Ready to calculate your runway?",
    ctaText:
      "Use our free calculator to see exactly how long your savings will last — and model best, realistic, and worst-case scenarios.",
    ctaLabel: "Try Easeful Free",
    moreFromBlog: "More from the blog",
    freeTool: "Free tool",
    shareLabel: "Share this post",
    copyLinkLabel: "Copy link",
    copiedLabel: "Copied!",
    tooltipCopyLink: "Copy link",
    tooltipLinkCopied: "Link copied",
    byLine: "By the Easeful team",
  },
  hr: {
    title: "Blog o financijskom planiranju | Easeful",
    description:
      "Stručni vodiči o financijskoj pisti, stopi potrošnje, promjeni karijere i donošenju sigurnih financijskih odluka.",
    hubEyebrow: "Vodiči za tvoju sljedeću financijsku odluku",
    hubEyebrowShort: "Vodiči za odluke",
    hubHeadline: "Vodiči za financijsko planiranje",
    hubSub:
      "Stručni vodiči koji vam pomažu izračunati financijsku pistu, razumjeti stopu potrošnje i donositi sigurne karijerne odluke.",
    filterLabel: "Filtriraj po temi",
    allCategories: "Sve",
    categoryCareer: "Promjena karijere",
    categoryCalculators: "Kalkulatori i alati",
    categoryFreelancing: "Freelancing",
    categoryComparisons: "Usporedbe",
    categoryDecisionMaking: "Odluke o potrošnji",
    readMore: "Pročitaj više",
    minRead: "min čitanja",
    postsFound: "članaka",
    prev: "Prethodna",
    next: "Sljedeća",
    pageOf: "od",
    sidebarCtaTitle: "Izračunaj svoju pistu",
    sidebarCtaText: "Besplatni alat za financijsko planiranje. Bez registracije.",
    sidebarCtaLabel: "Isprobaj besplatno",
    featuredLabel: "Istaknuto",
    backToBlog: "Natrag na Blog",
    publishedOn: "Objavljeno",
    ctaTitle: "Spreman izračunati svoju financijsku pistu?",
    ctaText:
      "Koristite naš besplatni kalkulator da vidite koliko dugo će trajati vaše uštedine i modelirajte optimistične, realne i pesimistične scenarije.",
    ctaLabel: "Isprobaj Easeful besplatno",
    moreFromBlog: "Više s bloga",
    freeTool: "Besplatni alat",
    shareLabel: "Podijeli ovaj post",
    copyLinkLabel: "Kopiraj vezu",
    copiedLabel: "Kopirano!",
    tooltipCopyLink: "Kopiraj link",
    tooltipLinkCopied: "Link kopiran",
    byLine: "Napisao tim Easeful",
  },
  de: {
    title: "Finanzplanungs-Blog | Easeful",
    description:
      "Expertenratgeber zu finanzieller Startbahn, Burn Rate, Karrierewechsel und sicheren Finanzentscheidungen.",
    hubEyebrow: "Ratgeber für deine nächste Finanzentscheidung",
    hubEyebrowShort: "Entscheidungsratgeber",
    hubHeadline: "Finanzplanungsratgeber",
    hubSub:
      "Expertenratgeber, die Ihnen helfen, Ihre Startbahn zu berechnen, Ihre Burn Rate zu verstehen und sichere Karriereentscheidungen zu treffen.",
    filterLabel: "Nach Thema filtern",
    allCategories: "Alle",
    categoryCareer: "Karrierewechsel",
    categoryCalculators: "Rechner und Tools",
    categoryFreelancing: "Freiberuflichkeit",
    categoryComparisons: "Vergleiche",
    categoryDecisionMaking: "Ausgabeentscheidungen",
    readMore: "Weiterlesen",
    minRead: "Min. Lesezeit",
    postsFound: "Artikel",
    prev: "Zurück",
    next: "Weiter",
    pageOf: "von",
    sidebarCtaTitle: "Berechne deine Startbahn",
    sidebarCtaText: "Kostenloses Finanzplanungstool. Keine Registrierung erforderlich.",
    sidebarCtaLabel: "Kostenlos testen",
    featuredLabel: "Empfohlen",
    backToBlog: "Zurück zum Blog",
    publishedOn: "Veröffentlicht",
    ctaTitle: "Bereit, Ihre Startbahn zu berechnen?",
    ctaText:
      "Verwenden Sie unseren kostenlosen Rechner, um genau zu sehen, wie lange Ihre Ersparnisse reichen, und modellieren Sie Best-, Realistic- und Worst-Case-Szenarien.",
    ctaLabel: "Easeful kostenlos testen",
    moreFromBlog: "Mehr vom Blog",
    freeTool: "Kostenloses Tool",
    shareLabel: "Diesen Beitrag teilen",
    copyLinkLabel: "Link kopieren",
    copiedLabel: "Kopiert!",
    tooltipCopyLink: "Link kopieren",
    tooltipLinkCopied: "Link kopiert",
    byLine: "Vom Easeful-Team",
  },
  es: {
    title: "Blog de planificación financiera | Easeful",
    description:
      "Guías expertas sobre margen financiero, tasa de gasto, transiciones profesionales y decisiones financieras con confianza.",
    hubEyebrow: "Guías para tu próxima decisión financiera",
    hubEyebrowShort: "Guías de decisión",
    hubHeadline: "Guías de planificación financiera",
    hubSub:
      "Guías expertas para ayudarte a calcular tu margen financiero, entender tu tasa de gasto y tomar decisiones profesionales con confianza.",
    filterLabel: "Filtrar por tema",
    allCategories: "Todos",
    categoryCareer: "Transición profesional",
    categoryCalculators: "Calculadoras y herramientas",
    categoryFreelancing: "Trabajo autónomo",
    categoryComparisons: "Comparativas",
    categoryDecisionMaking: "Decisiones de gasto",
    readMore: "Leer más",
    minRead: "min de lectura",
    postsFound: "artículos",
    prev: "Anterior",
    next: "Siguiente",
    pageOf: "de",
    sidebarCtaTitle: "Calcula tu margen financiero",
    sidebarCtaText: "Herramienta de planificación financiera gratuita. Sin registro.",
    sidebarCtaLabel: "Probar gratis",
    featuredLabel: "Destacado",
    backToBlog: "Volver al blog",
    publishedOn: "Publicado",
    ctaTitle: "¿Listo para calcular tu margen financiero?",
    ctaText:
      "Usa nuestra calculadora gratuita para ver exactamente cuánto durarán tus ahorros y modela escenarios optimistas, realistas y pesimistas.",
    ctaLabel: "Probar Easeful gratis",
    moreFromBlog: "Más del blog",
    freeTool: "Herramienta gratuita",
    shareLabel: "Compartir este artículo",
    copyLinkLabel: "Copiar enlace",
    copiedLabel: "¡Copiado!",
    tooltipCopyLink: "Copiar enlace",
    tooltipLinkCopied: "Enlace copiado",
    byLine: "Por el equipo de Easeful",
  },
};

export const BLOG_CATEGORIES = [
  "Career Transition",
  "Calculators & Tools",
  "Freelancing",
  "Comparisons",
  "Decision-Making",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export function getCategoryLabel(cat: string, t: BlogTranslation): string {
  const map: Record<string, string> = {
    "Career Transition": t.categoryCareer,
    "Calculators & Tools": t.categoryCalculators,
    Freelancing: t.categoryFreelancing,
    Comparisons: t.categoryComparisons,
    "Decision-Making": t.categoryDecisionMaking,
  };
  return map[cat] ?? cat;
}

export const CATEGORY_COLORS: Record<string, string> = {
  "Career Transition": "#8b7cf7",
  "Calculators & Tools": "#a78bfa",
  Freelancing: "#c4b5fd",
  Comparisons: "#b5b2c7",
  "Decision-Making": "#9d8df5",
};

export const CATEGORY_BG: Record<string, string> = {
  "Career Transition": "rgba(139,124,247,0.10)",
  "Calculators & Tools": "rgba(167,139,250,0.10)",
  Freelancing: "rgba(196,181,253,0.09)",
  Comparisons: "rgba(181,178,199,0.08)",
  "Decision-Making": "rgba(157,141,245,0.10)",
};
