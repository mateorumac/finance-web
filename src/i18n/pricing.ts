import type { Locale } from "../lib/i18n";

export interface PricingTranslation {
  title: string;
  description: string;

  // Hero
  heroBadge: string;
  heroHeadline: string;
  heroSub: string;
  heroCtaGhostLabel: string;

  // Why upgrade section
  whyUpgradeEyebrow: string;

  // Feature comparison table
  featureCompareHeading: string;
  colFeatureLabel: string;
  colFreeLabel: string;
  checkMarkLabel: string;
  crossMarkLabel: string;

  // FAQ
  faqSectionHeading: string;

  // Product preview
  previewEyebrow: string;
  previewBlock1Title: string;
  previewBlock1Sub: string;
  previewBlock1ImgAlt: string;
  previewBlock2Eyebrow: string;
  previewBlock2Title: string;
  previewBlock2Sub: string;
  previewBlock2ImgAlt: string;

  // Final CTA
  finalCtaTitle: string;
  finalCtaSub: string;
  finalCtaBtnPrimary: string;
  finalCtaBtnGhost: string;
  finalCtaMicro: string;

  // Footer CTA
  footerCtaTitle: string;
  footerCtaText: string;
  footerCtaLabel: string;

  // Checkout path
  checkoutPath: string;

  // Trust banner items (6 items, rendered twice for seamless scroll loop)
  trustItems: { title: string; caption: string; svg: string }[];

  // Upgrade reasons
  upgradeReasons: { title: string; body: string; svg: string }[];

  // Feature groups for comparison table
  featureGroups: {
    category: string;
    rows: { label: string; free: string | boolean; pro: string | boolean }[];
  }[];

  // FAQs
  faqs: { q: string; a: string }[];

  // Pricing cards: EN uses <PricingCards /> component; hr/de use raw HTML
  pricingCardsHtml: string;
}

const TRUST_ICON_LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const TRUST_ICON_CANCEL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M9 14L5 10l4-4"/><path d="M5 10h9a5 5 0 0 1 0 10H9"/></svg>`;
const TRUST_ICON_NOADS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`;
const TRUST_ICON_NOBANK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3.5 9.5L12 4.8L20.5 9.5"/><path d="M4.5 9.5H19.5M5.5 9.5V18.5M9.5 9.5V18.5M14.5 9.5V18.5M18.5 9.5V18.5M4 18.5H20"/><path d="M3.5 20.5L20.5 3.5" stroke-width="2.2"/></svg>`;
const TRUST_ICON_NODOCS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9" opacity="0.55"/><line x1="9" y1="14" x2="15" y2="20"/><line x1="15" y1="14" x2="9" y2="20"/></svg>`;
const TRUST_ICON_SHIELD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

const UPGRADE_SVG_CHART = `<svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M4.5 18H19.5M6.5 15.5L10 11.5L13 13.4L18 7.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="7.8" r="1.4" fill="currentColor" opacity="0.58"/></svg>`;
const UPGRADE_SVG_COMPARE = `<svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M5 6H10V11H5V6ZM14 6H19V11H14V6ZM5 14H10V19H5V14ZM14 14H19V19H14V14Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 8.5H14M10 16.5H14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" opacity="0.55"/></svg>`;
const UPGRADE_SVG_PDF = `<svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M7 3.5H14.5L18 7V20.5H7V3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 3.5V7H18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M10 11H15M10 14.5H15M10 18H13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" opacity="0.55"/></svg>`;

export const pricingTranslations: Record<Locale, PricingTranslation> = {
  en: {
    title: "Financial Runway Calculator Pricing – Free & Pro Plans – Easeful",
    description:
      "Try Easeful free, the financial scenario planning tool for big life decisions. Upgrade to Pro for unlimited scenarios, comparison, and PDF export.",

    heroBadge: "Pricing",
    heroHeadline: "Choose the plan that<br />fits your decisions",
    heroSub:
      "Easeful helps you plan financial decisions with clarity. From whether you can quit your job to whether a move makes sense. Start free and upgrade when you need more.",
    heroCtaGhostLabel: "Get Pro",

    whyUpgradeEyebrow: "Why upgrade",

    featureCompareHeading: "Compare plans",
    colFeatureLabel: "Feature",
    colFreeLabel: "Free",
    checkMarkLabel: "Yes",
    crossMarkLabel: "No",

    faqSectionHeading: "Billing FAQ",

    previewEyebrow: "See it in action",
    previewBlock1Title: "Every option, visible at once",
    previewBlock1Sub:
      "Compare multiple financial scenarios side by side before you decide. Pro gives you the full picture.",
    previewBlock1ImgAlt: "Easeful Pro scenario comparison screen showing multiple financial paths side by side",
    previewBlock2Eyebrow: "PDF export",
    previewBlock2Title: "Take your plan anywhere",
    previewBlock2Sub:
      "Export any snapshot as a clean PDF. Share it with a partner, advisor, or keep it for reference whenever you need it.",
    previewBlock2ImgAlt: "Easeful Pro PDF export screen showing a clean financial snapshot ready to download",

    finalCtaTitle: "Make your next big decision<br />with real clarity",
    finalCtaSub:
      "Upgrade to Pro and get unlimited scenarios, PDF export, and side-by-side comparison, everything you need to move forward with confidence.",
    finalCtaBtnPrimary: "Start with Pro",
    finalCtaBtnGhost: "Try free first",
    finalCtaMicro: "Start free · Upgrade anytime · Cancel anytime",

    footerCtaTitle: "Ready to upgrade?",
    footerCtaText: "Unlimited scenarios, PDF export, and side-by-side comparison.",
    footerCtaLabel: "Get Pro",

    checkoutPath: "/en/billing/checkout/",

    trustItems: [
      { title: "Secure checkout", caption: "Payments processed by Stripe", svg: TRUST_ICON_LOCK },
      { title: "Cancel anytime", caption: "No lock-in, no fees", svg: TRUST_ICON_CANCEL },
      { title: "No ads", caption: "We never sell your data", svg: TRUST_ICON_NOADS },
      { title: "No bank connection", caption: "Enter only what you choose to share", svg: TRUST_ICON_NOBANK },
      { title: "No documents required", caption: "No IDs, no forms, no uploads", svg: TRUST_ICON_NODOCS },
      { title: "Privacy-first design", caption: "Your data stays yours, always", svg: TRUST_ICON_SHIELD },
    ],

    upgradeReasons: [
      {
        title: "Unlimited scenario testing",
        body: "Run as many financial paths as you need. No caps, no limits. Explore every version of your decision.",
        svg: UPGRADE_SVG_CHART,
      },
      {
        title: "Compare decisions side by side",
        body: "See every option clearly before you choose. Lay out multiple scenarios and let the numbers speak.",
        svg: UPGRADE_SVG_COMPARE,
      },
      {
        title: "Export your plan as PDF",
        body: "Take your financial analysis anywhere. Share it with a partner, advisor, or just save it for later.",
        svg: UPGRADE_SVG_PDF,
      },
    ],

    featureGroups: [
      {
        category: "Planning",
        rows: [
          { label: "Snapshots", free: "1", pro: "Unlimited" },
          { label: "Scenarios per snapshot", free: "3", pro: "Unlimited" },
          { label: "Scenario comparison", free: false, pro: true },
        ],
      },
      {
        category: "Tracking",
        rows: [
          { label: "History access", free: true, pro: true },
          { label: "Purchase Check", free: true, pro: true },
        ],
      },
      {
        category: "Export",
        rows: [{ label: "PDF export", free: false, pro: true }],
      },
    ],

    faqs: [
      {
        q: "How does billing work?",
        a: "Easeful Pro is a monthly subscription billed through Stripe. You are charged once per billing cycle with no hidden fees.",
      },
      {
        q: "Can I change my plan later?",
        a: "Yes. You can upgrade or change your plan at any time in your account settings. Changes take effect immediately or at the start of the next billing cycle, depending on the type of change.",
      },
      {
        q: "Where can I manage my subscription?",
        a: "You can manage your plan, update payment details, and view invoices directly from the billing section in your account settings.",
      },
      {
        q: "Do I need to connect my bank account?",
        a: "No. Easeful never asks for bank credentials or read access. You enter only the numbers you choose to share, nothing more.",
      },
      {
        q: "What payment methods do you support?",
        a: "Payments are processed securely through Stripe. Most major credit and debit cards are supported depending on your region. Easeful does not store your full card details.",
      },
      {
        q: "Is there a refund policy?",
        a: "Yes. If you are not satisfied, you can request a full refund within 7 days of your first charge — no questions asked. After 7 days, payments are non-refundable, though you can cancel anytime to stop future billing. To request a refund, email support@tryeaseful.com.",
      },
      {
        q: "Can I cancel anytime?",
        a: "Yes. You can cancel your subscription at any time from your account settings. There are no cancellation fees.",
      },
      {
        q: "What happens after cancellation?",
        a: "Your Pro access continues until the end of the current billing period. After that your account moves to the Free plan.",
      },
    ],

    // EN uses the <PricingCards /> Astro component; this field is unused for 'en'
    pricingCardsHtml: "",
  },

  hr: {
    title: "Cijene kalkulatora financijske slobode – Besplatno i Pro – Easeful",
    description:
      "Isprobaj Easeful besplatno. Nadogradi na Pro za neograničene scenarije planiranja novčanog toka, usporedbu jednim pogledom i PDF izvoz. Otkaži kad god.",

    heroBadge: "Cijene",
    heroHeadline: "Odaberi plan<br />za svoje odluke",
    heroSub:
      "Easeful ti pomaže planirati financijske odluke s jasnoćom. Od pitanja možeš li dati otkaz do toga ima li selidba smisla. Počni besplatno i nadogradi kad zatreba.",
    heroCtaGhostLabel: "Uzmi Pro",

    whyUpgradeEyebrow: "Zašto nadograditi",

    featureCompareHeading: "Usporedi planove",
    colFeatureLabel: "Funkcija",
    colFreeLabel: "Besplatno",
    checkMarkLabel: "Da",
    crossMarkLabel: "Ne",

    faqSectionHeading: "Često postavljana pitanja",

    previewEyebrow: "Vidi u akciji",
    previewBlock1Title: "Sve opcije, vidljive odjednom",
    previewBlock1Sub:
      "Usporedi više financijskih scenarija jednim pogledom prije odluke. Pro ti daje cjelokupnu sliku.",
    previewBlock1ImgAlt: "Easeful Pro zaslon s usporedbom više financijskih scenarija jednim pogledom",
    previewBlock2Eyebrow: "PDF izvoz",
    previewBlock2Title: "Ponesi svoj plan sa sobom",
    previewBlock2Sub:
      "Izvezi bilo koje stanje kao čist PDF. Podijeli ga s partnerom, savjetnikom ili ga zadrži za referencu kad god ti zatreba.",
    previewBlock2ImgAlt: "Easeful Pro PDF izvoz, čist pregled financija spreman za preuzimanje",

    finalCtaTitle: "Donesi svoju sljedeću veliku odluku<br />s pravom jasnoćom",
    finalCtaSub:
      "Nadogradi na Pro i dobij neograničene scenarije, PDF izvoz i usporedbu jednim pogledom, sve što trebaš za siguran napredak.",
    finalCtaBtnPrimary: "Počni s Pro",
    finalCtaBtnGhost: "Probaj besplatno",
    finalCtaMicro: "Počni besplatno · Nadogradi kad hoćeš · Otkaži kad hoćeš",

    footerCtaTitle: "Spreman za nadogradnju?",
    footerCtaText: "Neograničeni scenariji, PDF izvoz i usporedba jednim pogledom.",
    footerCtaLabel: "Uzmi Pro",

    checkoutPath: "/hr/billing/checkout/",

    trustItems: [
      { title: "Sigurna naplata", caption: "Plaćanje putem Stripea", svg: TRUST_ICON_LOCK },
      { title: "Otkaži kada hoćeš", caption: "Bez obveza, bez naknada", svg: TRUST_ICON_CANCEL },
      { title: "Bez reklama", caption: "Ne prodajemo tvoje podatke", svg: TRUST_ICON_NOADS },
      { title: "Bez bankovne veze", caption: "Unosiš samo što želiš", svg: TRUST_ICON_NOBANK },
      { title: "Bez dokumenata", caption: "Bez osobnih iskaznica, obrazaca ni učitavanja", svg: TRUST_ICON_NODOCS },
      { title: "Privatnost na prvom mjestu", caption: "Tvoji podaci ostaju tvoji, uvijek", svg: TRUST_ICON_SHIELD },
    ],

    upgradeReasons: [
      {
        title: "Neograničeno testiranje scenarija",
        body: "Pokreni onoliko financijskih putova koliko ti treba. Bez ograničenja. Istraži svaku verziju svoje odluke.",
        svg: UPGRADE_SVG_CHART,
      },
      {
        title: "Usporedi odluke jednim pogledom",
        body: "Vidi svaku opciju jasno prije odabira. Postavi više scenarija i pusti da brojevi govore.",
        svg: UPGRADE_SVG_COMPARE,
      },
      {
        title: "Izvezi plan kao PDF",
        body: "Ponesi svoju financijsku analizu bilo gdje. Podijeli je s partnerom, savjetnikom ili je spremi za kasnije.",
        svg: UPGRADE_SVG_PDF,
      },
    ],

    featureGroups: [
      {
        category: "Planiranje",
        rows: [
          { label: "Stanja", free: "1", pro: "Neograničeno" },
          { label: "Scenariji po stanju", free: "3", pro: "Neograničeno" },
          { label: "Usporedba scenarija", free: false, pro: true },
        ],
      },
      {
        category: "Praćenje",
        rows: [
          { label: "Pristup povijesti", free: true, pro: true },
          { label: "Provjera kupnje", free: true, pro: true },
        ],
      },
      {
        category: "Izvoz",
        rows: [{ label: "PDF izvoz", free: false, pro: true }],
      },
    ],

    faqs: [
      {
        q: "Kako funkcionira naplata?",
        a: "Easeful Pro je mjesečna pretplata koja se naplaćuje putem Stripea. Naplaćuje se jednom po ciklusu naplate bez skrivenih troškova.",
      },
      {
        q: "Mogu li promijeniti plan kasnije?",
        a: "Da. Možeš u bilo kojem trenutku nadograditi ili promijeniti plan u postavkama računa. Promjene se primjenjuju odmah ili na početku sljedećeg obračunskog razdoblja, ovisno o vrsti promjene.",
      },
      {
        q: "Gdje mogu upravljati svojom pretplatom?",
        a: "Možeš upravljati planom, ažurirati podatke o plaćanju i pregledati račune izravno iz odjeljka za naplatu u postavkama računa.",
      },
      {
        q: "Moram li povezati bankovni račun?",
        a: "Ne. Easeful nikada ne traži bankovne podatke ni pristup za čitanje. Unosiš samo brojeve koje odabereš, ništa više.",
      },
      {
        q: "Koje načine plaćanja podržavate?",
        a: "Plaćanja se obrađuju sigurno putem Stripea. Podržane su većina glavnih kreditnih i debitnih kartica, ovisno o tvojoj regiji. Easeful ne pohranjuje tvoje potpune podatke o kartici.",
      },
      {
        q: "Postoji li politika povrata sredstava?",
        a: "Da. Ako nisi zadovoljan, možeš zatražiti puni povrat unutar 7 dana od prve naplate — bez pitanja. Nakon 7 dana, plaćanja su nepovratna, ali možeš otkazati u bilo koje doba kako bi zaustavio buduće naplate. Za zahtjev za povrat, pošalji e-mail na support@tryeaseful.com.",
      },
      {
        q: "Mogu li otkazati u bilo koje vrijeme?",
        a: "Da. Možeš otkazati pretplatu u bilo koje doba u postavkama svog računa. Nema naknade za otkazivanje.",
      },
      {
        q: "Što se događa nakon otkazivanja?",
        a: "Pro pristup nastavlja se do kraja trenutnog obračunskog razdoblja. Nakon toga tvoj račun prelazi na besplatni plan.",
      },
    ],

    pricingCardsHtml: `<section class="cards" aria-label="Planovi cijena" data-pricing-cards data-billing="annual">

        <!-- Billing toggle -->
        <div class="billingToggleWrap">
          <div class="billingToggle" role="group" aria-label="Period naplate" data-billing-toggle>
            <div class="billingSlider" aria-hidden="true"></div>
            <button class="billingBtn" data-plan="monthly" type="button" aria-pressed="false">
              Mjesečno
            </button>
            <button class="billingBtn billingBtn--active" data-plan="annual" type="button" aria-pressed="true">
              Godišnje
              <span class="billingBtnBadge">Uštedi 30%</span>
            </button>
          </div>
        </div>

        <div class="cardsGrid">

          <!-- Free -->
          <div class="card reveal" style="--d: 0ms;">
            <div class="cardHeader">
              <span class="planName">Besplatno</span>
              <div class="planPrice">
                <span class="priceAmount">€0</span>
                <span class="pricePer">zauvijek</span>
              </div>
              <p class="planDesc">Počni besplatno i istraži mogućnosti Easefula.</p>
            </div>
            <ul class="featureList" aria-label="Značajke besplatnog plana">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                1 stanje
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Do 3 scenarija po stanju
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Osnovno planiranje odluka
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Pristup povijesti
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Provjera kupnje
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                PDF izvoz
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                Usporedba scenarija jednim pogledom
              </li>
            </ul>
            <div class="cardFooter">
              <a class="btn btn--ghost" href="https://app.tryeaseful.com">Počni besplatno</a>
            </div>
          </div>

          <!-- Pro -->
          <div class="card card--pro reveal" style="--d: 100ms;" aria-label="Pro plan — preporučeno">
            <div class="proBadge">Najveća vrijednost</div>
            <div class="cardHeader">
              <span class="planName">Pro</span>
              <div class="priceBlockWrap">
                <!-- Annual price (default) -->
                <div class="priceBlock" data-annual>
                  <div class="planPrice">
                    <span class="priceAmount">49 €</span>
                    <span class="pricePer">/ godina</span>
                    <span class="priceSave">Uštedi 23 €</span>
                  </div>
                  <p class="priceEquiv">≈ 4,08 € / mj. uz godišnju naplatu</p>
                </div>
                <!-- Monthly price -->
                <div class="priceBlock" data-monthly>
                  <div class="planPrice">
                    <span class="priceAmount">5,99 €</span>
                    <span class="pricePer">/ mjesec</span>
                  </div>
                </div>
              </div>
              <p class="planDesc">Za svakoga tko donosi ozbiljne financijske odluke.</p>
            </div>
            <ul class="featureList" aria-label="Značajke Pro plana">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Neograničen broj stanja
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Neograničeni scenariji
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Pristup povijesti
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Provjera kupnje
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                PDF izvoz
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Usporedba scenarija jednim pogledom
              </li>
            </ul>
            <div class="proExtras">
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M5 14.5V12a7 7 0 0 1 14 0v2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                    <rect x="3.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                    <rect x="17.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                  </svg>
                </span>
                Prioritetna podrška
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 2.5l2.4 7.2h7.6l-6.2 4.5 2.4 7.2L12 17l-6.2 4.4 2.4-7.2L2 9.7h7.6L12 2.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  </svg>
                </span>
                Rani pristup novim funkcijama
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 3.5L21 8.5L12 13.5L3 8.5L12 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M3 13.5L12 18.5L21 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
                Buduće napredne mogućnosti
              </div>
            </div>
            <div class="cardFooter">
              <a class="btn btn--primary" href="/hr/billing/checkout/">Nadogradi na Pro</a>
              <div class="trustMicro">
                Otkaži kada hoćeš
              </div>
            </div>
          </div>

        </div>
      </section>`,
  },

  de: {
    title: "Preise – Finanzieller Runway-Rechner – Kostenlos & Pro – Easeful",
    description:
      "Teste Easeful kostenlos, den Finanz-Szenarioplaner für große Lebensentscheidungen. Upgrade auf Pro für unbegrenzte Szenarien, Vergleich und PDF-Export.",

    heroBadge: "Preise",
    heroHeadline: "Wähle den Plan<br />für deine Entscheidungen",
    heroSub:
      "Easeful hilft dir, finanzielle Entscheidungen klar zu planen. Ob du deinen Job kündigen kannst oder ob ein Umzug sinnvoll ist. Starte kostenlos und upgrade, wenn du mehr brauchst.",
    heroCtaGhostLabel: "Pro holen",

    whyUpgradeEyebrow: "Warum upgraden",

    featureCompareHeading: "Pläne vergleichen",
    colFeatureLabel: "Funktion",
    colFreeLabel: "Kostenlos",
    checkMarkLabel: "Ja",
    crossMarkLabel: "Nein",

    faqSectionHeading: "Häufig gestellte Fragen",

    previewEyebrow: "In Aktion sehen",
    previewBlock1Title: "Alle Optionen auf einen Blick",
    previewBlock1Sub:
      "Vergleiche mehrere Finanzszenarien nebeneinander, bevor du entscheidest. Pro gibt dir das vollständige Bild.",
    previewBlock1ImgAlt: "Easeful Pro Szenarien-Vergleichsansicht mit mehreren Finanzpfaden nebeneinander",
    previewBlock2Eyebrow: "PDF-Export",
    previewBlock2Title: "Deinen Plan überallhin mitnehmen",
    previewBlock2Sub:
      "Exportiere jeden Snapshot als sauberes PDF. Teile es mit einem Partner, Berater oder behalte es als Referenz, wann immer du es brauchst.",
    previewBlock2ImgAlt: "Easeful Pro PDF-Export, sauberer Finanz-Snapshot bereit zum Herunterladen",

    finalCtaTitle: "Triff deine nächste große Entscheidung<br />mit echter Klarheit",
    finalCtaSub:
      "Upgrade auf Pro und erhalte unbegrenzte Szenarien, PDF-Export und Nebeneinander-Vergleich, alles was du brauchst, um sicher voranzugehen.",
    finalCtaBtnPrimary: "Mit Pro starten",
    finalCtaBtnGhost: "Erst kostenlos testen",
    finalCtaMicro: "Kostenlos starten · Jederzeit upgraden · Jederzeit kündigen",

    footerCtaTitle: "Bereit zum Upgraden?",
    footerCtaText: "Unbegrenzte Szenarien, PDF-Export und Nebeneinander-Vergleich.",
    footerCtaLabel: "Pro holen",

    checkoutPath: "/de/billing/checkout/",

    trustItems: [
      { title: "Sicherer Checkout", caption: "Zahlungen via Stripe", svg: TRUST_ICON_LOCK },
      { title: "Jederzeit kündigen", caption: "Keine Bindung, keine Gebühren", svg: TRUST_ICON_CANCEL },
      { title: "Keine Werbung", caption: "Wir verkaufen keine Daten", svg: TRUST_ICON_NOADS },
      { title: "Kein Bankkonto nötig", caption: "Du gibst nur ein, was du möchtest", svg: TRUST_ICON_NOBANK },
      { title: "Keine Dokumente", caption: "Kein Ausweis, kein Formular, kein Upload", svg: TRUST_ICON_NODOCS },
      { title: "Datenschutz zuerst", caption: "Deine Daten bleiben deine, immer", svg: TRUST_ICON_SHIELD },
    ],

    upgradeReasons: [
      {
        title: "Unbegrenzte Szenarien-Tests",
        body: "Führe so viele Finanzpfade durch, wie du brauchst. Keine Obergrenzen. Erkunde jede Version deiner Entscheidung.",
        svg: UPGRADE_SVG_CHART,
      },
      {
        title: "Entscheidungen nebeneinander vergleichen",
        body: "Sieh jede Option klar, bevor du wählst. Lege mehrere Szenarien aus und lass die Zahlen sprechen.",
        svg: UPGRADE_SVG_COMPARE,
      },
      {
        title: "Plan als PDF exportieren",
        body: "Nimm deine Finanzanalyse überallhin mit. Teile sie mit einem Partner, Berater oder speichere sie für später.",
        svg: UPGRADE_SVG_PDF,
      },
    ],

    featureGroups: [
      {
        category: "Planung",
        rows: [
          { label: "Snapshots", free: "1", pro: "Unbegrenzt" },
          { label: "Szenarien pro Snapshot", free: "3", pro: "Unbegrenzt" },
          { label: "Szenarien-Vergleich", free: false, pro: true },
        ],
      },
      {
        category: "Verlauf",
        rows: [
          { label: "Verlaufszugriff", free: true, pro: true },
          { label: "Kaufprüfung", free: true, pro: true },
        ],
      },
      {
        category: "Export",
        rows: [{ label: "PDF-Export", free: false, pro: true }],
      },
    ],

    faqs: [
      {
        q: "Wie funktioniert die Abrechnung?",
        a: "Easeful Pro ist ein monatliches Abonnement, das über Stripe abgerechnet wird. Du wirst einmal pro Abrechnungszeitraum belastet, ohne versteckte Gebühren.",
      },
      {
        q: "Kann ich meinen Plan später ändern?",
        a: "Ja. Du kannst deinen Plan jederzeit in den Kontoeinstellungen upgraden oder ändern. Änderungen werden entweder sofort oder zu Beginn des nächsten Abrechnungszeitraums wirksam, je nach Art der Änderung.",
      },
      {
        q: "Wo kann ich mein Abonnement verwalten?",
        a: "Du kannst deinen Plan verwalten, Zahlungsdetails aktualisieren und Rechnungen direkt im Abrechnungsbereich deiner Kontoeinstellungen einsehen.",
      },
      {
        q: "Muss ich mein Bankkonto verbinden?",
        a: "Nein. Easeful fragt nie nach Bankzugangsdaten oder Lesezugang. Du gibst nur die Zahlen ein, die du teilen möchtest, nichts mehr.",
      },
      {
        q: "Welche Zahlungsmethoden unterstützt ihr?",
        a: "Zahlungen werden sicher über Stripe verarbeitet. Die meisten gängigen Kredit- und Debitkarten werden unterstützt, abhängig von deiner Region. Easeful speichert nicht deine vollständigen Kartendaten.",
      },
      {
        q: "Gibt es eine Rückerstattungsrichtlinie?",
        a: "Ja. Wenn du nicht zufrieden bist, kannst du innerhalb von 7 Tagen nach deiner ersten Abbuchung eine vollständige Rückerstattung beantragen — ohne Fragen. Nach 7 Tagen sind Zahlungen nicht erstattungsfähig, du kannst aber jederzeit kündigen, um zukünftige Abbuchungen zu stoppen. Für eine Rückerstattung sende eine E-Mail an support@tryeaseful.com.",
      },
      {
        q: "Kann ich jederzeit kündigen?",
        a: "Ja. Du kannst dein Abonnement jederzeit in deinen Kontoeinstellungen kündigen. Es gibt keine Stornogebühren.",
      },
      {
        q: "Was passiert nach der Kündigung?",
        a: "Dein Pro-Zugang bleibt bis zum Ende des aktuellen Abrechnungszeitraums bestehen. Danach wechselt dein Konto zum kostenlosen Plan.",
      },
    ],

    pricingCardsHtml: `<section class="cards" aria-label="Preispläne" data-pricing-cards data-billing="annual">

        <!-- Billing toggle -->
        <div class="billingToggleWrap">
          <div class="billingToggle" role="group" aria-label="Abrechnungszeitraum" data-billing-toggle>
            <div class="billingSlider" aria-hidden="true"></div>
            <button class="billingBtn" data-plan="monthly" type="button" aria-pressed="false">
              Monatlich
            </button>
            <button class="billingBtn billingBtn--active" data-plan="annual" type="button" aria-pressed="true">
              Jährlich
              <span class="billingBtnBadge">30% sparen</span>
            </button>
          </div>
        </div>

        <div class="cardsGrid">

          <!-- Free -->
          <div class="card reveal" style="--d: 0ms;">
            <div class="cardHeader">
              <span class="planName">Kostenlos</span>
              <div class="planPrice">
                <span class="priceAmount">€0</span>
                <span class="pricePer">für immer</span>
              </div>
              <p class="planDesc">Jetzt starten und Easeful kostenlos erkunden.</p>
            </div>
            <ul class="featureList" aria-label="Funktionen des kostenlosen Plans">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                1 Snapshot
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Bis zu 3 Szenarien pro Snapshot
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Grundlegende Entscheidungsplanung
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Verlaufszugriff
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Kaufprüfung
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                PDF-Export
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                Szenarien-Vergleich nebeneinander
              </li>
            </ul>
            <div class="cardFooter">
              <a class="btn btn--ghost" href="https://app.tryeaseful.com">Kostenlos starten</a>
            </div>
          </div>

          <!-- Pro -->
          <div class="card card--pro reveal" style="--d: 100ms;" aria-label="Pro Plan — empfohlen">
            <div class="proBadge">Bestes Angebot</div>
            <div class="cardHeader">
              <span class="planName">Pro</span>
              <div class="priceBlockWrap">
                <!-- Annual price (default) -->
                <div class="priceBlock" data-annual>
                  <div class="planPrice">
                    <span class="priceAmount">49 €</span>
                    <span class="pricePer">/ Jahr</span>
                    <span class="priceSave">Spare 23 €</span>
                  </div>
                  <p class="priceEquiv">≈ 4,08 € / Monat, jährlich abgerechnet</p>
                </div>
                <!-- Monthly price -->
                <div class="priceBlock" data-monthly>
                  <div class="planPrice">
                    <span class="priceAmount">5,99 €</span>
                    <span class="pricePer">/ Monat</span>
                  </div>
                </div>
              </div>
              <p class="planDesc">Für alle, die wichtige finanzielle Entscheidungen treffen.</p>
            </div>
            <ul class="featureList" aria-label="Funktionen des Pro Plans">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Unbegrenzte Snapshots
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Unbegrenzte Szenarien
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Verlaufszugriff
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Kaufprüfung
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                PDF-Export
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Szenarien-Vergleich nebeneinander
              </li>
            </ul>
            <div class="proExtras">
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M5 14.5V12a7 7 0 0 1 14 0v2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                    <rect x="3.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                    <rect x="17.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                  </svg>
                </span>
                Prioritätssupport
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 2.5l2.4 7.2h7.6l-6.2 4.5 2.4 7.2L12 17l-6.2 4.4 2.4-7.2L2 9.7h7.6L12 2.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  </svg>
                </span>
                Früher Zugang zu neuen Funktionen
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 3.5L21 8.5L12 13.5L3 8.5L12 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M3 13.5L12 18.5L21 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
                Zukünftige erweiterte Tools
              </div>
            </div>
            <div class="cardFooter">
              <a class="btn btn--primary" href="/de/billing/checkout/">Auf Pro upgraden</a>
              <div class="trustMicro">
                Jederzeit kündigen
              </div>
            </div>
          </div>

        </div>
      </section>`,
  },

  es: {
    title: "Precios de la calculadora de margen financiero – Gratis y Pro – Easeful",
    description:
      "Prueba Easeful gratis, la herramienta de planificación de escenarios financieros para grandes decisiones vitales. Mejora a Pro para escenarios ilimitados, comparación y exportación a PDF.",

    heroBadge: "Precios",
    heroHeadline: "Elige el plan que<br />se adapta a tus decisiones",
    heroSub:
      "Easeful te ayuda a planificar decisiones financieras con claridad. Desde si puedes dejar tu trabajo hasta si tiene sentido mudarte. Comienza gratis y mejora cuando necesites más.",
    heroCtaGhostLabel: "Obtener Pro",

    whyUpgradeEyebrow: "Por qué mejorar",

    featureCompareHeading: "Comparar planes",
    colFeatureLabel: "Función",
    colFreeLabel: "Gratis",
    checkMarkLabel: "Sí",
    crossMarkLabel: "No",

    faqSectionHeading: "Preguntas frecuentes",

    previewEyebrow: "Míralo en acción",
    previewBlock1Title: "Todas las opciones, visibles de un vistazo",
    previewBlock1Sub:
      "Compara múltiples escenarios financieros uno al lado del otro antes de decidir. Pro te da la imagen completa.",
    previewBlock1ImgAlt: "Pantalla de comparación de escenarios de Easeful Pro mostrando múltiples caminos financieros",
    previewBlock2Eyebrow: "Exportar PDF",
    previewBlock2Title: "Lleva tu plan a cualquier lugar",
    previewBlock2Sub:
      "Exporta cualquier instantánea como un PDF limpio. Compártelo con tu pareja, asesor o guárdalo como referencia cuando lo necesites.",
    previewBlock2ImgAlt: "Pantalla de exportación PDF de Easeful Pro con una instantánea financiera lista para descargar",

    finalCtaTitle: "Toma tu próxima gran decisión<br />con total claridad",
    finalCtaSub:
      "Mejora a Pro y obtén escenarios ilimitados, exportación a PDF y comparación lado a lado, todo lo que necesitas para avanzar con confianza.",
    finalCtaBtnPrimary: "Empezar con Pro",
    finalCtaBtnGhost: "Probar gratis primero",
    finalCtaMicro: "Empieza gratis · Mejora cuando quieras · Cancela cuando quieras",

    footerCtaTitle: "¿Listo para mejorar?",
    footerCtaText: "Escenarios ilimitados, exportación a PDF y comparación lado a lado.",
    footerCtaLabel: "Obtener Pro",

    checkoutPath: "/es/billing/checkout/",

    trustItems: [
      { title: "Pago seguro", caption: "Pagos procesados por Stripe", svg: TRUST_ICON_LOCK },
      { title: "Cancela cuando quieras", caption: "Sin compromisos, sin cargos", svg: TRUST_ICON_CANCEL },
      { title: "Sin publicidad", caption: "Nunca vendemos tus datos", svg: TRUST_ICON_NOADS },
      { title: "Sin conexión bancaria", caption: "Introduce solo lo que quieras compartir", svg: TRUST_ICON_NOBANK },
      { title: "Sin documentos", caption: "Sin DNI, sin formularios, sin subidas", svg: TRUST_ICON_NODOCS },
      { title: "Privacidad ante todo", caption: "Tus datos son siempre tuyos", svg: TRUST_ICON_SHIELD },
    ],

    upgradeReasons: [
      {
        title: "Escenarios ilimitados",
        body: "Ejecuta tantos caminos financieros como necesites. Sin límites. Explora cada versión de tu decisión.",
        svg: UPGRADE_SVG_CHART,
      },
      {
        title: "Compara decisiones lado a lado",
        body: "Ve cada opción con claridad antes de elegir. Presenta varios escenarios y deja que los números hablen.",
        svg: UPGRADE_SVG_COMPARE,
      },
      {
        title: "Exporta tu plan como PDF",
        body: "Lleva tu análisis financiero a cualquier lugar. Compártelo con tu pareja, un asesor o guárdalo para más adelante.",
        svg: UPGRADE_SVG_PDF,
      },
    ],

    featureGroups: [
      {
        category: "Planificación",
        rows: [
          { label: "Instantáneas", free: "1", pro: "Ilimitadas" },
          { label: "Escenarios por instantánea", free: "3", pro: "Ilimitados" },
          { label: "Comparación de escenarios", free: false, pro: true },
        ],
      },
      {
        category: "Historial",
        rows: [
          { label: "Acceso al historial", free: true, pro: true },
          { label: "Verificación de compra", free: true, pro: true },
        ],
      },
      {
        category: "Exportar",
        rows: [{ label: "Exportar PDF", free: false, pro: true }],
      },
    ],

    faqs: [
      {
        q: "¿Cómo funciona la facturación?",
        a: "Easeful Pro es una suscripción mensual facturada a través de Stripe. Se te cobra una vez por ciclo de facturación sin cargos ocultos.",
      },
      {
        q: "¿Puedo cambiar mi plan más adelante?",
        a: "Sí. Puedes mejorar o cambiar tu plan en cualquier momento desde la configuración de tu cuenta. Los cambios surten efecto de inmediato o al inicio del siguiente ciclo de facturación, según el tipo de cambio.",
      },
      {
        q: "¿Dónde puedo gestionar mi suscripción?",
        a: "Puedes gestionar tu plan, actualizar los datos de pago y ver las facturas directamente desde la sección de facturación en la configuración de tu cuenta.",
      },
      {
        q: "¿Necesito conectar mi cuenta bancaria?",
        a: "No. Easeful nunca solicita credenciales bancarias ni acceso de lectura. Solo introduces los números que tú eliges compartir, nada más.",
      },
      {
        q: "¿Qué métodos de pago aceptáis?",
        a: "Los pagos se procesan de forma segura a través de Stripe. Se admiten la mayoría de las tarjetas de crédito y débito principales según tu región. Easeful no almacena los datos completos de tu tarjeta.",
      },
      {
        q: "¿Existe una política de reembolso?",
        a: "Sí. Si no estás satisfecho, puedes solicitar un reembolso completo dentro de los 7 días desde tu primer cargo, sin preguntas. Pasados los 7 días, los pagos no son reembolsables, aunque puedes cancelar en cualquier momento para detener cobros futuros. Para solicitar un reembolso, escríbenos a support@tryeaseful.com.",
      },
      {
        q: "¿Puedo cancelar en cualquier momento?",
        a: "Sí. Puedes cancelar tu suscripción en cualquier momento desde la configuración de tu cuenta. No hay cargos por cancelación.",
      },
      {
        q: "¿Qué ocurre tras la cancelación?",
        a: "Tu acceso Pro continúa hasta el final del período de facturación actual. Después, tu cuenta pasa al plan gratuito.",
      },
    ],

    pricingCardsHtml: `<section class="cards" aria-label="Planes de precios" data-pricing-cards data-billing="annual">

        <!-- Billing toggle -->
        <div class="billingToggleWrap">
          <div class="billingToggle" role="group" aria-label="Ciclo de facturación" data-billing-toggle>
            <div class="billingSlider" aria-hidden="true"></div>
            <button class="billingBtn" data-plan="monthly" type="button" aria-pressed="false">
              Mensual
            </button>
            <button class="billingBtn billingBtn--active" data-plan="annual" type="button" aria-pressed="true">
              Anual
              <span class="billingBtnBadge">Ahorra 30%</span>
            </button>
          </div>
        </div>

        <div class="cardsGrid">

          <!-- Free -->
          <div class="card reveal" style="--d: 0ms;">
            <div class="cardHeader">
              <span class="planName">Gratis</span>
              <div class="planPrice">
                <span class="priceAmount">€0</span>
                <span class="pricePer">para siempre</span>
              </div>
              <p class="planDesc">Empieza gratis y explora todo lo que Easeful ofrece.</p>
            </div>
            <ul class="featureList" aria-label="Funciones del plan gratuito">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                1 instantánea
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Hasta 3 escenarios por instantánea
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Planificación básica de decisiones
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Acceso al historial
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Verificación de compra
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                Exportar PDF
              </li>
              <li class="featureItem featureItem--excluded">
                <span class="featureX" aria-hidden="true"></span>
                Comparación de escenarios lado a lado
              </li>
            </ul>
            <div class="cardFooter">
              <a class="btn btn--ghost" href="https://app.tryeaseful.com">Empezar gratis</a>
            </div>
          </div>

          <!-- Pro -->
          <div class="card card--pro reveal" style="--d: 100ms;" aria-label="Plan Pro — recomendado">
            <div class="proBadge">Mejor valor</div>
            <div class="cardHeader">
              <span class="planName">Pro</span>
              <div class="priceBlockWrap">
                <!-- Annual price (default) -->
                <div class="priceBlock" data-annual>
                  <div class="planPrice">
                    <span class="priceAmount">49 €</span>
                    <span class="pricePer">/ año</span>
                    <span class="priceSave">Ahorra 23 €</span>
                  </div>
                  <p class="priceEquiv">≈ 4,08 € / mes con facturación anual</p>
                </div>
                <!-- Monthly price -->
                <div class="priceBlock" data-monthly>
                  <div class="planPrice">
                    <span class="priceAmount">5,99 €</span>
                    <span class="pricePer">/ mes</span>
                  </div>
                </div>
              </div>
              <p class="planDesc">Para quienes toman decisiones financieras importantes.</p>
            </div>
            <ul class="featureList" aria-label="Funciones del plan Pro">
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Instantáneas ilimitadas
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Escenarios ilimitados
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Acceso al historial
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Verificación de compra
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Exportar PDF
              </li>
              <li class="featureItem featureItem--included">
                <span class="featureCheck" aria-hidden="true"></span>
                Comparación de escenarios lado a lado
              </li>
            </ul>
            <div class="proExtras">
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M5 14.5V12a7 7 0 0 1 14 0v2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                    <rect x="3.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                    <rect x="17.5" y="14" width="3" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/>
                  </svg>
                </span>
                Soporte prioritario
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 2.5l2.4 7.2h7.6l-6.2 4.5 2.4 7.2L12 17l-6.2 4.4 2.4-7.2L2 9.7h7.6L12 2.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  </svg>
                </span>
                Acceso anticipado a nuevas funciones
              </div>
              <div class="proExtra">
                <span class="proExtraIcon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" focusable="false">
                    <path d="M12 3.5L21 8.5L12 13.5L3 8.5L12 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                    <path d="M3 13.5L12 18.5L21 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
                Futuras herramientas avanzadas
              </div>
            </div>
            <div class="cardFooter">
              <a class="btn btn--primary" href="/es/billing/checkout/">Mejorar a Pro</a>
              <div class="trustMicro">
                Cancela cuando quieras
              </div>
            </div>
          </div>

        </div>
      </section>`,
  },
};
