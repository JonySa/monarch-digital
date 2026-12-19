
"use client";

import { useState } from "react";
import Image from "next/image";

const translations = {
  EN: {
    nav: ["Home", "Services", "Portfolio", "About", "Contact"],
    tag: "INDEPENDENT DIGITAL STUDIO",
 hero1: "Web design & development.",
  hero2: "Websites built for ambitious businesses.",
  intro: "MONARCH DIGITAL designs and develops responsive business websites, improves Google visibility and creates tailored digital solutions for companies across Europe, the UK and the US.",
    explore: "EXPLORE OUR SERVICES",
    contact: "START A PROJECT",
    scroll: "SCROLL TO DISCOVER",
    label: "WHAT WE DO",
    servicesTitle: "Digital solutions. Built around you.",
    servicesIntro: "From the first idea to a fully launched online presence, we take care of every detail.",
    services: [
      ["01", "Website Development", "Modern, responsive websites designed and developed from scratch to represent your business.", "↗"],
      ["02", "Google Visibility & SEO", "Google indexing, Search Console setup and search optimization to help customers find you.", "⌕"],
      ["03", "Google Business & Maps", "Business profile creation, optimization and Google Maps presence for local businesses.", "◎"],
      ["04", "Specialized Websites", "Tailored digital platforms for transport, logistics, professional services and local companies.", "◇"],
      ["05", "Deployment & Hosting", "GitHub workflows, Vercel deployment, domain configuration and website maintenance.", "⌘"],
      ["06", "Digital Consulting", "Practical technical guidance to turn your business goals into effective digital solutions.", "✳"]
    ],
    portfolioLabel: "SELECTED WORK",
    portfolioTitle: "Built with purpose.",
    portfolioText: "Every project starts with understanding the business behind it. Our portfolio showcases real work and practical digital solutions.",
    portfolioButton: "DISCUSS YOUR PROJECT",
    selectedProject: "SELECTED PROJECT",
projectTitle: "Transport & Logistics",
projectSubtitle: "Digital presence. Professional identity.",
    aboutLabel: "THE STUDIO",
    aboutTitle: "Technology meets ambition.",
    aboutText: "MONARCH DIGITAL is an independent digital studio combining premium design, modern web development and digital strategy to help ambitious businesses build a distinctive and effective online presence.",
    aboutText2: "We combine modern development tools with a practical approach: from the first line of code to publication and visibility on Google.",
    tools: "OUR TECHNOLOGY",
    contactLabel: "LET'S WORK TOGETHER",
    contactTitle: "Have a project in mind?",
    contactText: "Let's turn your idea into a professional digital experience. Get in touch and tell us what you need.",
    contactButton: "GET IN TOUCH",
    footer: "Independent Digital Studio.",
    rights: "All rights reserved.",
    back: "BACK TO TOP"
  },

  DE: {
    nav: ["Startseite", "Leistungen", "Projekte", "Über uns", "Kontakt"],
    tag: "UNABHÄNGIGES DIGITALSTUDIO",
 hero1: "Webdesign & Webentwicklung.",
  hero2: "Websites für ambitionierte Unternehmen.",
  intro: "MONARCH DIGITAL gestaltet und entwickelt responsive Unternehmenswebsites, verbessert die Sichtbarkeit bei Google und bietet individuelle digitale Lösungen für Unternehmen in Europa, Großbritannien und den USA.",
    explore: "UNSERE LEISTUNGEN",
    contact: "PROJEKT STARTEN",
    scroll: "MEHR ENTDECKEN",
    label: "UNSERE LEISTUNGEN",
    servicesTitle: "Digitale Lösungen. Für Ihr Unternehmen.",
    servicesIntro: "Von der ersten Idee bis zum fertigen Online-Auftritt kümmern wir uns um jedes Detail.",
    services: [
      ["01", "Website-Entwicklung", "Moderne, responsive Websites, individuell von Grund auf für Ihr Unternehmen entwickelt.", "↗"],
      ["02", "Google-Sichtbarkeit & SEO", "Google-Indexierung, Search Console und Suchmaschinenoptimierung für mehr Sichtbarkeit.", "⌕"],
      ["03", "Google Business & Maps", "Erstellung und Optimierung von Unternehmensprofilen und Google-Maps-Präsenz.", "◎"],
      ["04", "Spezialisierte Websites", "Individuelle Websites für Transport, Logistik, professionelle Dienstleistungen und lokale Unternehmen.", "◇"],
      ["05", "Deployment & Hosting", "GitHub-Workflows, Vercel-Veröffentlichung, Domain-Konfiguration und Wartung.", "⌘"],
      ["06", "Digitale Beratung", "Technische Beratung für die Umsetzung Ihrer geschäftlichen Ziele in digitale Lösungen.", "✳"]
    ],
    portfolioLabel: "AUSGEWÄHLTE PROJEKTE",
    portfolioTitle: "Mit Konzept entwickelt.",
    portfolioText: "Jedes Projekt beginnt mit dem Verständnis für das Unternehmen dahinter. Unser Portfolio zeigt echte Arbeit und praktische digitale Lösungen.",
    portfolioButton: "PROJEKT BESPRECHEN",
    selectedProject: "AUSGEWÄHLTES PROJEKT",
projectTitle: "Transport & Logistik",
projectSubtitle: "Digitale Präsenz. Professionelle Identität.",
    aboutLabel: "DAS STUDIO",
    aboutTitle: "Technologie trifft Ambition.",
    aboutText: "MONARCH DIGITAL ist ein unabhängiges Digitalstudio, das hochwertiges Design, moderne Webentwicklung und digitale Strategie verbindet, damit ambitionierte Unternehmen einen unverwechselbaren und wirkungsvollen Online-Auftritt aufbauen können.",
    aboutText2: "Wir verbinden moderne Entwicklungstechnologien mit einem praxisorientierten Ansatz – vom ersten Code bis zur Veröffentlichung und Google-Sichtbarkeit.",
    tools: "UNSERE TECHNOLOGIEN",
    contactLabel: "LASSEN SIE UNS ZUSAMMENARBEITEN",
    contactTitle: "Sie haben ein Projekt?",
    contactText: "Verwandeln wir Ihre Idee in einen professionellen digitalen Auftritt. Erzählen Sie uns von Ihrem Vorhaben.",
    contactButton: "KONTAKT AUFNEHMEN",
    footer: "Unabhängiges Digitalstudio.",
    rights: "Alle Rechte vorbehalten.",
    back: "NACH OBEN"
  },
  RO: {
    nav: ["Acasă", "Servicii", "Portofoliu", "Despre noi", "Contact"],
    tag: "STUDIO DIGITAL INDEPENDENT",
hero1: "Web design și dezvoltare web.",
  hero2: "Website-uri pentru afaceri ambițioase.",
  intro: "MONARCH DIGITAL creează website-uri responsive pentru companii, îmbunătățește vizibilitatea în Google și dezvoltă soluții digitale personalizate pentru afaceri din Europa, Marea Britanie și SUA.",
    explore: "DESCOPERĂ SERVICIILE",
    contact: "ÎNCEPE UN PROIECT",
    scroll: "DESCOPERĂ MAI MULT",
    label: "CE FACEM",
    servicesTitle: "Soluții digitale. Construite pentru tine.",
    servicesIntro: "De la prima idee până la o prezență online completă, ne ocupăm de fiecare detaliu.",
    services: [
      ["01", "Creare website-uri", "Website-uri moderne, responsive, create de la zero pentru a reprezenta profesional afacerea ta.", "↗"],
      ["02", "Vizibilitate Google & SEO", "Indexare Google, configurare Search Console și optimizare pentru motoarele de căutare.", "⌕"],
      ["03", "Google Business & Maps", "Creare și optimizare profil de companie și prezență pe Google Maps.", "◎"],
      ["04", "Website-uri specializate", "Platforme personalizate pentru transport, logistică, servicii profesionale și afaceri locale.", "◇"],
      ["05", "Publicare & Hosting", "Fluxuri GitHub, publicare prin Vercel, configurare domenii și mentenanță.", "⌘"],
      ["06", "Consultanță digitală", "Îndrumare tehnică pentru transformarea obiectivelor afacerii în soluții digitale eficiente.", "✳"]
    ],
    portfolioLabel: "PROIECTE SELECTATE",
    portfolioTitle: "Construite cu un scop.",
    portfolioText: "Fiecare proiect începe prin înțelegerea afacerii. Portofoliul nostru va prezenta proiecte reale și soluții digitale practice.",
    portfolioButton: "DISCUTĂM PROIECTUL TĂU",
    selectedProject: "PROIECT SELECTAT",
    projectTitle: "Transport & Logistică",
    projectSubtitle: "Prezență digitală. Identitate profesională.",
    aboutLabel: "STUDIOUL",
    aboutTitle: "Tehnologia întâlnește ambiția.",
    aboutText: "MONARCH DIGITAL este un studio digital independent care îmbină designul premium, dezvoltarea web modernă și strategia digitală pentru a ajuta afacerile ambițioase să construiască o prezență online distinctivă și eficientă.",
    aboutText2: "Combinăm instrumentele moderne de dezvoltare cu o abordare practică: de la primul rând de cod până la publicare și vizibilitate pe Google.",
    tools: "TEHNOLOGIILE NOASTRE",
    contactLabel: "HAI SĂ COLABORĂM",
    contactTitle: "Ai un proiect în minte?",
    contactText: "Transformăm ideea ta într-o experiență digitală profesională. Contactează-ne și spune-ne de ce ai nevoie.",
    contactButton: "IA LEGĂTURA CU NOI",
    footer: "Studio digital independent.",
    rights: "Toate drepturile rezervate.",
    back: "ÎNAPOI SUS"
  },

  FR: {
    nav: ["Accueil", "Services", "Portfolio", "À propos", "Contact"],
    tag: "STUDIO DIGITAL INDÉPENDANT",
hero1: "Conception et développement web.",
  hero2: "Des sites web pour les entreprises ambitieuses.",
  intro: "MONARCH DIGITAL conçoit des sites web adaptatifs pour les entreprises, améliore leur visibilité sur Google et développe des solutions numériques personnalisées en Europe, au Royaume-Uni et aux États-Unis.",
    explore: "DÉCOUVRIR NOS SERVICES",
    contact: "DÉMARRER UN PROJET",
    scroll: "DÉCOUVRIR",
    label: "NOS SERVICES",
    servicesTitle: "Des solutions numériques. Pensées pour vous.",
    servicesIntro: "De la première idée à une présence en ligne complète, nous prenons soin de chaque détail.",
    services: [
      ["01", "Création de sites web", "Des sites web modernes et responsives, conçus de zéro pour représenter votre entreprise avec professionnalisme.", "↗"],
      ["02", "Visibilité Google & SEO", "Indexation Google, configuration de Search Console et optimisation pour les moteurs de recherche.", "⌕"],
      ["03", "Google Business & Maps", "Création et optimisation de profils d'entreprise et présence sur Google Maps.", "◎"],
      ["04", "Sites web spécialisés", "Des plateformes personnalisées pour le transport, la logistique, les services professionnels et les entreprises locales.", "◇"],
      ["05", "Déploiement & Hébergement", "Workflows GitHub, déploiement sur Vercel, configuration de domaines et maintenance de sites web.", "⌘"],
      ["06", "Conseil numérique", "Un accompagnement technique pour transformer vos objectifs commerciaux en solutions numériques efficaces.", "✳"]
    ],
    portfolioLabel: "PROJETS SÉLECTIONNÉS",
    portfolioTitle: "Créés avec une vision.",
    portfolioText: "Chaque projet commence par la compréhension de l'entreprise qui le porte. Notre portfolio présente des réalisations concrètes et des solutions numériques pratiques.",
    portfolioButton: "PARLONS DE VOTRE PROJET",
    selectedProject: "PROJET SÉLECTIONNÉ",
projectTitle: "Transport & Logistique",
projectSubtitle: "Présence numérique. Identité professionnelle.",
    aboutLabel: "LE STUDIO",
    aboutTitle: "La technologie au service de l'ambition.",
    aboutText: "MONARCH DIGITAL est un studio numérique indépendant qui associe design haut de gamme, développement web moderne et stratégie digitale pour aider les entreprises ambitieuses à construire une présence en ligne distinctive et efficace.",
    aboutText2: "Nous associons des outils de développement modernes à une approche concrète : de la première ligne de code à la mise en ligne et à la visibilité sur Google.",
    tools: "NOS TECHNOLOGIES",
    contactLabel: "TRAVAILLONS ENSEMBLE",
    contactTitle: "Vous avez un projet en tête ?",
    contactText: "Transformons votre idée en une expérience numérique professionnelle. Contactez-nous et expliquez-nous vos besoins.",
    contactButton: "CONTACTEZ-NOUS",
    footer: "Studio numérique indépendant.",
    rights: "Tous droits réservés.",
    back: "RETOUR EN HAUT"
  }
};



const serviceIcons = [
  <svg key="website" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="11" width="50" height="39" rx="3" />
    <path d="M7 20h50M14 15.5h.5M19 15.5h.5M24 15.5h.5M24 32h16M24 38h10M43 29l8 8-5 1-2 5-4-14z" />
  </svg>,

  <svg key="seo" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="27" cy="27" r="15" />
    <path d="M38 38l13 13M27 18v6l5 3M27 11v2M12 27h2M40 27h2" />
  </svg>,

  <svg key="maps" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 55s19-17 19-32a19 19 0 1 0-38 0c0 15 19 32 19 32z" />
    <circle cx="32" cy="23" r="7" />
    <path d="M24 43h16" />
  </svg>,

  <svg key="platforms" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="46" height="46" rx="3" />
    <path d="M9 22h46M22 22v33" />
    <rect x="28" y="29" width="19" height="16" rx="1" />
    <path d="M32 34h11M32 39h7M15 15h.5M19 15h.5" />
  </svg>,

  <svg key="hosting" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 42H14a9 9 0 0 1 0-18 15 15 0 0 1 28-4 11 11 0 0 1 8 22H46M32 52V32M24 40l8-8 8 8" />
  </svg>,

  <svg key="consulting" viewBox="0 0 64 64" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="32" r="22" />
    <circle cx="32" cy="32" r="13" />
    <path d="M32 10v9M54 32h-9M32 54v-9M10 32h9M32 25l3 7-3 7-3-7 3-7z" />
  </svg>,
];

type Language = "EN" | "DE" | "RO" | "FR";

export function HomePage({ initialLanguage = "EN" }: { initialLanguage?: Language }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[language];
  const serviceHref = {
  EN: "/services",
  DE: "/de/services",
  RO: "/ro/services",
  FR: "/fr/services",
}[language];

const serviceImages = [
  "/images/5.jpeg",
  "/images/02-hero-devices.png",
  "/images/05-contact-landmark.png",
  "/images/03-selected-work-truck.png",
  "/images/6.jpeg",
  "/images/01-hero-office-dev.png",
];

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#eeeae2] selection:bg-[#c5a46d] selection:text-black">
      
<header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-xl">
  {/* BARA PRINCIPALA */}
  <div className="mx-auto flex w-full items-center justify-between px-4 py-2 sm:px-6 sm:py-3 lg:px-10">

    {/* LOGO STANGA */}
    <a href="#home" onClick={() => setMenuOpen(false)} className="group flex items-center gap-1">
  <span className="text-3xl text-[#c5a46d] transition duration-300 group-hover:scale-110">
    ♛
  </span>

  <span className="flex flex-col leading-[0.7]">
    <span className="text-sm font-semibold tracking-[0.13em]">
      MONARCH
    </span>
    <span className="mt-0.5 text-[8px] tracking-[0.38em] text-[#c5a46d]">
      DIGITAL
    </span>
  </span>
</a>

    {/* LIMBA + BUTON MENIU DREAPTA */}
    <div className="flex items-center gap-3 sm:gap-6">

      <div className="flex gap-2 text-xs font-semibold tracking-widest">
  {(["EN", "DE", "RO", "FR"] as const).map((lang) => {
    const routes = {
      EN: "/",
      DE: "/de",
      RO: "/ro",
      FR: "/fr",
    };

    return (
      <button
        key={lang}
        type="button"
        onClick={() => {
          window.location.href = routes[lang];
        }}
        className={`transition ${
          language === lang
            ? "text-[#c5a46d]"
            : "text-white/65 hover:text-white"
        }`}
      >
        {lang}
      </button>
    );
  })}
</div>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        
        aria-label={
  menuOpen
    ? language === "DE"
      ? "Menü schließen"
      : language === "RO"
      ? "Închide meniul"
      : language === "FR"
      ? "Fermer le menu"
      : "Close menu"
    : language === "DE"
    ? "Menü öffnen"
    : language === "RO"
    ? "Deschide meniul"
    : language === "FR"
    ? "Ouvrir le menu"
    : "Open menu"
}
        aria-expanded={menuOpen}
        aria-controls="monarch-menu"
       className="flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center text-xl sm:text-2xl text-[#c5a46d] transition duration-300 hover:text-white"
      >
        <span className="transition-transform duration-300">
          {menuOpen ? "×" : "☰"}
        </span>
      </button>

    </div>
  </div>

 
{/* MENIU DESCHIS */}
<div
  id="monarch-menu"
 className={`absolute right-4 top-full z-50 grid w-[calc(100%-2rem)] max-w-sm transition-all duration-500 ease-in-out sm:right-6 lg:right-10 ${
  menuOpen
    ? "visible grid-rows-[1fr] opacity-100"
    : "invisible grid-rows-[0fr] opacity-0 pointer-events-none"
}`}
>
  <div className="overflow-hidden">
    <nav className="ml-auto w-full max-w-sm border border-white/10 bg-[#101010] shadow-2xl">
      <div className="px-6 py-6">

        <p className="mb-6 text-[9px] font-bold tracking-[0.4em] text-[#c5a46d]">
          MONARCH DIGITAL — NAVIGATION
        </p>

        <div className="flex flex-col">
          {t.nav.map((item, i) => (
  <a
    key={item}
    href={
  i === 1
    ? language === "DE"
      ? "/de/services"
      : language === "RO"
      ? "/ro/services"
      : language === "FR"
      ? "/fr/services"
      : "/services"
    : ["#home", "", "#portfolio", "#about", "#contact"][i]
}
    onClick={() => setMenuOpen(false)}
    className="group flex items-center justify-between border-b border-white/10 py-5 transition hover:border-[#c5a46d]/50"
  >
    <span className="flex items-center gap-6">
      <span className="text-xs tracking-widest text-[#c5a46d]/60">
        0{i + 1}
      </span>

      <span className="text-lg font-light text-white/75 transition group-hover:translate-x-2 group-hover:text-[#c5a46d]">
        {item}
      </span>
    </span>

    <span className="text-[#c5a46d] opacity-0 transition group-hover:opacity-100">
      →
    </span>
  </a>
))}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <span className="text-[9px] tracking-[0.3em] text-white/25">
            {language === "DE"
  ? "IHRE VISION. UNSER DIGITALES HANDWERK."
  : language === "RO"
  ? "VIZIUNEA TA. EXPERTIZA NOASTRĂ DIGITALĂ."
  : language === "FR"
  ? "VOTRE VISION. NOTRE SAVOIR-FAIRE DIGITAL."
  : "YOUR VISION. OUR DIGITAL CRAFT."}
          </span>
          <span className="text-2xl text-[#c5a46d]">♛</span>
        </div>

      </div>
    </nav>
  </div>
</div>


</header>


      
<section id="home" className="relative flex min-h-600px items-center overflow-hidden px-6 py-20 sm:min-h-680px lg:min-h-790px lg:px-10 lg:py-28">

 {/* IMAGINE DE FUNDAL */}
<div className="absolute inset-0 z-0">
  <Image
  src="/images/07-hero-office-wide.png"
  alt="MONARCH DIGITAL premium digital studio"
  fill
  preload
  sizes="100vw"
  quality={80}
  className="object-cover object-center"
/>

  {/* Gradient mult mai discret */}
  <div className="absolute inset-0 bg-linear-to-r from-black/5 via-black/10 to-[#080808]/75" />

  {/* Întunecare subtilă pentru contrast */}
  <div className="absolute inset-0 bg-black/5" />
</div>

 {/* DETALII DECORATIVE */}
<div className="absolute right--130px top-16 h-550px w-550px rounded-full border border-[#c5a46d]/10" />
<div className="absolute right--40px top-28 h-370px w-370px rounded-full border border-[#c5a46d]/15" />
<div className="absolute right-20 top-48 hidden text-260px text-[#c5a46d]/0.045 lg:block">♛</div>

{/* TEXT HERO */}
<div className="relative z-10 mx-auto w-full max-w-7xl">
  <div className="max-w-3xl -translate-y-8 lg:-translate-y-12">

    <div className="monarch-fade-up monarch-delay-1 mb-6 flex items-center gap-4">
      <span className="h-px w-12 bg-[#c5a46d]" />
      <span className="text-[10px] font-semibold tracking-[0.35em] text-[#c5a46d]">
        {t.tag}
      </span>
    </div>

    <h1 className="monarch-slide-up text-5xl font-light leading-[1.05] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[76px]">
      {t.hero1}<br />
      <span className="font-medium text-[#c5a46d]">
        {t.hero2}
      </span>
    </h1>

    <p className="monarch-fade-up monarch-delay-3 mt-6 max-w-lg text-base leading-7 text-white/70 md:text-lg">
      {t.intro}
    </p>

    <div className="monarch-fade-up monarch-delay-4 mt-8 flex flex-wrap gap-3">
      <a
        href={serviceHref}
        className="bg-[#c5a46d] px-7 py-4 text-[10px] font-bold tracking-[0.16em] text-black transition hover:bg-[#e0c18c]"
      >
        {t.explore} ↗
      </a>

      <a
        href="#contact"
        className="border border-white/30 px-7 py-4 text-[10px] font-bold tracking-[0.16em] transition hover:border-[#c5a46d] hover:text-[#c5a46d]"
      >
        {t.contact}
      </a>
    </div>

  </div>

  <div className="monarch-fade-up monarch-delay-5 mt-8 flex items-center gap-2 text-[9px] tracking-[0.3em] text-white/65">
    <span className="h-8 w-px bg-[#c5a46d]" />
    {t.scroll}
  </div>
</div>
</section>
     <section
  id="services"
  className="border-y border-white/10 bg-[#080808] px-6 py-20 lg:px-10 lg:py-24"
>
  <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_2fr] lg:gap-16">

    {/* PARTEA STANGA */}
    <div className="max-w-md">

      <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">
        {t.label}
      </p>

      <h2 className="text-4xl font-light leading-[1.12] tracking-tight md:text-5xl">
  {t.servicesTitle}
</h2>

      <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
        {t.servicesIntro}
      </p>

      <a
       href={serviceHref}
        className="mt-8 inline-flex items-center gap-3 bg-[#c5a46d] px-6 py-3 text-[10px] font-bold tracking-[0.12em] text-black transition duration-300 hover:bg-[#e0c18c]"
      >
        {t.explore} →
      </a>

    </div>

    {/* PARTEA DREAPTA - GRID SERVICII */}
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">

      {t.services.map((service, i) => (
        <article
          key={service[0]}
          className="group relative min-h-165px overflow-hidden rounded-md border border-white/10 bg-[#101010] p-6 transition-all duration-500 hover:border-[#c5a46d]/40 hover:bg-[#151412]"
        >

          {/* LUMINA DISCRETA */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#c5a46d]/5 blur-2xl transition duration-500 group-hover:bg-[#c5a46d]/10" />

          <div className="relative flex h-full gap-4">

            {/* ICON */}
            <div className="flex w-10 shrink-0 items-start justify-center pt-1 text-[#c5a46d] transition-all duration-500 group-hover:scale-110 group-hover:text-[#e0c18c]">
              {serviceIcons[i]}
            </div>

            {/* TEXT */}
            <div className="min-w-0 flex-1">

              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#c5a46d]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mb-2 text-sm font-semibold leading-snug text-white">
                {service[1]}
              </h3>

              <p className="text-[11px] leading-[1.6] text-white/50">
                {service[2]}
              </p>

            </div>
          </div>

        </article>
      ))}

    </div>

  </div>
</section>

     
<section id="portfolio" className="px-6 py-24 lg:px-10 lg:py-32">
  <div className="mx-auto max-w-7xl">
    <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

      {/* TEXT PORTFOLIO */}
      <div>
        <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">
          {t.portfolioLabel}
        </p>

        <h2 className="text-4xl font-light leading-tight tracking-tight md:text-5xl">
          {t.portfolioTitle}
        </h2>

        <p className="mt-7 max-w-lg text-sm leading-8 text-white/55">
          {t.portfolioText}
        </p>

        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-3 border-b border-[#c5a46d] pb-3 text-[10px] font-bold tracking-[0.2em] text-[#c5a46d] transition hover:text-white"
        >
          {t.portfolioButton} ↗
        </a>
        
      </div>

      

{/* TTOM MOBILE WEBSITE SHOWCASE */}
<div className="group relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-md border border-[#c5a46d]/25 bg-[#0d0d0d]">

  {/* GOLDEN BACKGROUND GLOW */}
  <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#c5a46d]/10 blur-[100px]" />

  <div className="pointer-events-none absolute inset-5 border border-white/5" />

  {/* PROJECT LABEL */}
  <div className="absolute left-8 top-8 z-10">
    <p className="text-[9px] font-bold tracking-[0.35em] text-[#c5a46d]">
      {t.selectedProject}
    </p>
    <p className="mt-2 text-xs tracking-widest text-white/50">
      TTOM INNSBRUCK
    </p>
  </div>

  {/* SMARTPHONE */}
  <a
  href="/portfolio/ttom-innsbruck"
  aria-label="View TTOM Innsbruck case study by MONARCH DIGITAL"
    className="relative z-10 mt-10 block w-[145px] overflow-hidden rounded-[2rem] border-[5px] border-[#292929] bg-black shadow-[0_25px_70px_rgba(0,0,0,0.8)] transition duration-700 group-hover:-translate-y-2 group-hover:scale-[1.03] sm:w-[165px]"
  >
   <div className="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-black">
  <Image
    src="/images/ttom-mobile-portfolio.png"
    alt="TTOM Innsbruck mobile website designed by MONARCH DIGITAL"
    fill
    sizes="(max-width: 640px) 145px, 165px"
    quality={80}
    className="object-cover object-top"
  />
</div>

    <div className="pointer-events-none absolute -right-[6px] top-24 h-12 w-[3px] rounded-full bg-[#555]" />
  </a>

  {/* BOTTOM PROJECT DESCRIPTION */}
  <div className="absolute bottom-7 left-8 right-8 flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-white">
        {t.projectTitle}
      </p>
      <p className="mt-1 text-[9px] tracking-wider text-white/45">
        {t.projectSubtitle}
      </p>
    </div>
    <span className="text-xl text-[#c5a46d]">↗</span>
  </div>



      </div>
    </div>
  </div>
</section>


      
<section id="about" className="relative overflow-hidden bg-[#101010] px-6 py-24 lg:px-10 lg:py-32">
  <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#c5a46d]/5 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* ABOUT INTRO */}
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">
          {t.aboutLabel}
        </p>

        <h2 className="max-w-xl text-4xl font-light leading-tight tracking-tight md:text-5xl">
          {t.aboutTitle}
        </h2>

        <div className="mt-8 h-px w-20 bg-[#c5a46d]/60" />
      </div>

      <div>
        <p className="text-base leading-8 text-white/70">
          {t.aboutText}
        </p>

        <p className="mt-5 text-sm leading-8 text-white/45">
          {t.aboutText2}
        </p>
      </div>
    </div>

   
    {/* TECHNOLOGIES */}
    <div className="mt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-[10px] font-bold tracking-[0.3em] text-[#c5a46d]">
            {t.tools}
          </p>
          <h3 className="text-2xl font-light tracking-wide text-white md:text-3xl">
            {language === "DE" ? "Technologien & Plattformen" : language === "RO" ? "Tehnologii și platforme" : language === "FR" ? "Technologies & plateformes" : "Technologies & Platforms"}
          </h3>
        </div>

        <p className="max-w-xs text-xs leading-6 text-white/65">
          {language === "DE"
            ? "Die Werkzeuge hinter jedem Projekt – von der Entwicklung bis zum Start."
            : language === "RO"
            ? "Instrumentele din spatele fiecărui proiect, de la dezvoltare până la lansare."
            : language === "FR"
            ? "Les outils derrière chaque projet, du développement jusqu'au lancement."
            : "The tools behind every project, from development to launch."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {[
          { name: "HTML5", logo: "html5", color: "E34F26" },
          { name: "CSS3", logo: "css", color: "1572B6" },
          { name: "JavaScript", logo: "javascript", color: "F7DF1E" },
          { name: "TypeScript", logo: "typescript", color: "3178C6" },
          { name: "React", logo: "react", color: "61DAFB" },
          { name: "Next.js", logo: "nextdotjs", color: "FFFFFF" },
          { name: "Tailwind CSS", logo: "tailwindcss", color: "06B6D4" },
          { name: "Google Maps", logo: "googlemaps", color: "4285F4" },
          { name: "Google Search Console", logo: "googlesearchconsole", color: "4285F4" },
          { name: "Google Business Profile", logo: "google", color: "FFFFFF" },
          { name: "Git", logo: "git", color: "F05032" },
          { name: "GitHub", logo: "github", color: "FFFFFF" },
          { name: "Vercel", logo: "vercel", color: "FFFFFF" },
          { name: "VS Code", logo: "vscode", color: "007ACC", customLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
        ].map((tool) => (
          <div
            key={tool.name}
            className="group flex min-h-[112px] flex-col items-center justify-center gap-3 border border-white/[0.07] bg-white/[0.02] px-3 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a46d]/40 hover:bg-[#c5a46d]/[0.04]"
          >
            <img
              src={tool.customLogo || `https://cdn.simpleicons.org/${tool.logo}/${tool.color}`}
              alt={`${tool.name} logo`}
              loading="lazy"
              className="h-7 w-7 object-contain opacity-75 transition duration-300 group-hover:opacity-100"
            />

            <span className="text-center text-[10px] tracking-wide text-white/55 transition-colors group-hover:text-white/90">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* WHAT WE DELIVER */}
    <div className="mt-20 border-t border-white/10 pt-12">
      <p className="mb-8 text-[10px] font-bold tracking-[0.3em] text-[#c5a46d]">
        {language === "DE" ? "VON DER IDEE BIS ZUM START" : language === "RO" ? "DE LA CONCEPT LA LANSARE" : language === "FR" ? "DU CONCEPT AU LANCEMENT" : "FROM CONCEPT TO LAUNCH"}
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {({
          EN: [
            { number: "01", title: "Web Development", description: "Custom websites, responsive layouts and modern user experiences." },
            { number: "02", title: "Google Visibility", description: "SEO foundations, Search Console and Google Business Profile setup." },
            { number: "03", title: "Deployment", description: "Domain configuration, hosting, publishing and launch checks." },
            { number: "04", title: "Final Optimization", description: "Mobile testing, performance checks, contact forms and final details." },
          ],
          DE: [
            { number: "01", title: "Webentwicklung", description: "Individuelle Websites, responsive Layouts und moderne Nutzererlebnisse." },
            { number: "02", title: "Google-Sichtbarkeit", description: "SEO-Grundlagen, Search Console und Einrichtung des Google Unternehmensprofils." },
            { number: "03", title: "Veröffentlichung", description: "Domain-Konfiguration, Hosting, Veröffentlichung und abschließende Startprüfungen." },
            { number: "04", title: "Abschlussoptimierung", description: "Mobile Tests, Leistungsprüfungen, Kontaktformulare und letzte Details." },
          ],
          RO: [
            { number: "01", title: "Dezvoltare web", description: "Website-uri personalizate, design responsive și experiențe moderne pentru utilizatori." },
            { number: "02", title: "Vizibilitate pe Google", description: "Fundamente SEO, Search Console și configurarea profilului Google Business." },
            { number: "03", title: "Publicare", description: "Configurarea domeniului, găzduire, publicare și verificări înainte de lansare." },
            { number: "04", title: "Optimizare finală", description: "Testare pe mobil, verificarea performanței, formulare de contact și detalii finale." },
          ],
          FR: [
            { number: "01", title: "Développement web", description: "Sites web sur mesure, mises en page adaptatives et expériences utilisateur modernes." },
            { number: "02", title: "Visibilité sur Google", description: "Bases du SEO, Search Console et configuration du profil Google Business." },
            { number: "03", title: "Mise en ligne", description: "Configuration du domaine, hébergement, publication et vérifications avant lancement." },
            { number: "04", title: "Optimisation finale", description: "Tests mobiles, contrôles des performances, formulaires de contact et derniers détails." },
          ],
        }[language]).map((item) => (
          <div key={item.number} className="group">
            <span className="text-xs tracking-widest text-[#c5a46d]">
              {item.number}
            </span>

            <h4 className="mb-3 mt-4 text-base font-medium text-white/90">
              {item.title}
            </h4>

            <p className="text-sm leading-7 text-white/65">
              {item.description}
            </p>

            <div className="mt-6 h-px w-10 bg-[#c5a46d]/40 transition-all duration-300 group-hover:w-full" />
          </div>
        ))}
      </div>
    </div>

        

  </div>
</section>

     
<section id="contact" className="relative overflow-hidden px-6 py-32 text-center lg:px-10">
  <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />

  <div className="relative mx-auto max-w-3xl">
    <p className="mb-6 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">
      {t.contactLabel}
    </p>

    <h2 className="text-4xl font-light md:text-6xl">
      {t.contactTitle}
    </h2>

    <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/45">
      {t.contactText}
    </p>

    <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
      
<a
  href="mailto:monarchdigital.contact@gmail.com"
  className="inline-flex w-full max-w-[280px] items-center justify-center gap-3 border border-[#c5a46d]/50 px-7 py-5 text-[10px] font-bold tracking-[0.18em] text-[#c5a46d] transition duration-300 hover:bg-[#c5a46d] hover:text-black"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
 {language === "DE"
  ? "E-MAIL SCHREIBEN"
  : language === "RO"
  ? "TRIMITE E-MAIL"
  : language === "FR"
  ? "ENVOYER UN E-MAIL"
  : "EMAIL US"}
  <span>↗</span>
</a>

<a
  href="https://wa.me/40793620876"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex w-full max-w-[280px] items-center justify-center gap-3 border border-[#c5a46d]/50 px-7 py-5 text-[10px] font-bold tracking-[0.18em] text-[#c5a46d] transition duration-300 hover:bg-[#c5a46d] hover:text-black"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.49-8.42ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.51-1.79-1.69-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
  WHATSAPP
  <span>↗</span>
</a>

    </div>
  </div>
</section>

      <footer className="border-t border-white/10 px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <a href="#home" className="text-sm font-semibold tracking-[0.2em]">MONARCH <span className="text-[#c5a46d]">DIGITAL</span></a>
          <p className="text-xs text-white/65">© 2026 MONARCH DIGITAL. {t.rights}</p>
          <a href="#home" className="text-[9px] tracking-[0.2em] text-[#c5a46d]">{t.back} ↑</a>
        </div>
      </footer>
    </main>
  );
}
export default function Home() {
  return <HomePage initialLanguage="EN" />;
}