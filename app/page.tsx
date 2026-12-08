
"use client";

import { useState } from "react";

const translations = {
  EN: {
    nav: ["Home", "Services", "Portfolio", "About", "Contact"],
    tag: "INDEPENDENT DIGITAL STUDIO",
    hero1: "Your vision.",
    hero2: "Our digital craft.",
    intro: "We build powerful digital experiences that help businesses stand out, get discovered and grow.",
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
    aboutLabel: "THE STUDIO",
    aboutTitle: "Technology meets ambition.",
    aboutText: "MONARCH DIGITAL is an independent digital studio focused on building professional websites and helping businesses establish a stronger online presence.",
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
    hero1: "Ihre Vision.",
    hero2: "Unsere digitale Kreativität.",
    intro: "Wir entwickeln leistungsstarke digitale Erlebnisse, mit denen Unternehmen sichtbar werden und wachsen.",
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
    aboutLabel: "DAS STUDIO",
    aboutTitle: "Technologie trifft Ambition.",
    aboutText: "MONARCH DIGITAL ist ein unabhängiges Digitalstudio mit Fokus auf professionelle Websites und eine stärkere Online-Präsenz für Unternehmen.",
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
    hero1: "Viziunea ta.",
    hero2: "Creativitatea noastră digitală.",
    intro: "Construim experiențe digitale puternice care ajută afacerile să se remarce, să fie descoperite și să crească.",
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
    aboutLabel: "STUDIOUL",
    aboutTitle: "Tehnologia întâlnește ambiția.",
    aboutText: "MONARCH DIGITAL este un studio digital independent, axat pe crearea de website-uri profesionale și dezvoltarea prezenței online a afacerilor.",
    aboutText2: "Combinăm instrumentele moderne de dezvoltare cu o abordare practică: de la primul rând de cod până la publicare și vizibilitate pe Google.",
    tools: "TEHNOLOGIILE NOASTRE",
    contactLabel: "HAI SĂ COLABORĂM",
    contactTitle: "Ai un proiect în minte?",
    contactText: "Transformăm ideea ta într-o experiență digitală profesională. Contactează-ne și spune-ne de ce ai nevoie.",
    contactButton: "IA LEGĂTURA CU NOI",
    footer: "Studio digital independent.",
    rights: "Toate drepturile rezervate.",
    back: "ÎNAPOI SUS"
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

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "DE" | "RO">("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[language];

const serviceImages = [
  "/images/04-the-studio.png",
  "/images/02-hero-devices.png",
  "/images/05-contact-landmark.png",
  "/images/03-selected-work-truck.png",
  "/images/06-dark-gold-texture.png",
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
        {(["EN", "DE", "RO"] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            className={`transition ${
              language === lang
                ? "text-[#c5a46d]"
                : "text-white/35 hover:text-white"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        
        aria-label={menuOpen ? "Close menu" : "Open menu"}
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
    href={["#home", "/services", "#portfolio", "#about", "#contact"][i]}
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
            YOUR VISION. OUR DIGITAL CRAFT.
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
  <img
    src="/images/07-hero-office-wide.png"
    alt="MONARCH DIGITAL premium digital studio"
    className="h-full w-full object-cover object-center"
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
        href="/services"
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

  <div className="monarch-fade-up monarch-delay-5 mt-8 flex items-center gap-2 text-[9px] tracking-[0.3em] text-white/40">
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
        Digital solutions.
        <span className="block font-medium text-[#c5a46d]">
          Built around you.
        </span>
      </h2>

      <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
        {t.servicesIntro}
      </p>

      <a
       href="/services"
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

      {/* IMAGINE PROIECT */}
      <div className="group relative aspect-4/3 overflow-hidden border border-[#c5a46d]/25 bg-[#111]">

        <img
          src="/images/03-selected-work-truck.png"
          alt="MONARCH DIGITAL - Transport and logistics website project"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />

        <div className="absolute inset-4 border border-white/10 transition duration-500 group-hover:border-[#c5a46d]/40" />

        <div className="absolute bottom-8 left-8 right-8">
          <p className="mb-3 text-[9px] font-bold tracking-[0.35em] text-[#c5a46d]">
            SELECTED PROJECT
          </p>

          <h3 className="text-2xl font-light tracking-wide text-white md:text-3xl">
            Transport & Logistics
          </h3>

          <p className="mt-2 text-xs tracking-wider text-white/55">
            Digital presence. Professional identity.
          </p>
        </div>

      </div>
    </div>
  </div>
</section>


      <section id="about" className="bg-[#101010] px-6 py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">{t.aboutLabel}</p>
            <h2 className="text-4xl font-light leading-tight md:text-5xl">{t.aboutTitle}</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-white/65">{t.aboutText}</p>
            <p className="mt-5 text-sm leading-8 text-white/40">{t.aboutText2}</p>
            <p className="mb-6 mt-12 text-[10px] font-bold tracking-[0.3em] text-[#c5a46d]">{t.tools}</p>
            <div className="flex flex-wrap gap-3">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "VS Code", "GitHub", "Vercel", "Google"].map(tool => (
                <span key={tool} className="border border-white/10 px-4 py-3 text-xs text-white/65">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-6 py-32 text-center lg:px-10">
        <div className="absolute left-1/2 top-1/2 h-500px w-500px -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-6 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">{t.contactLabel}</p>
          <h2 className="text-4xl font-light md:text-6xl">{t.contactTitle}</h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/45">{t.contactText}</p>
          <p className="mt-8 text-xs tracking-widest text-[#c5a46d]">CONTACT DETAILS COMING SOON</p>
          <a href="#home" className="mt-8 inline-flex border border-[#c5a46d]/60 px-9 py-4 text-[10px] font-bold tracking-[0.2em] text-[#c5a46d] transition hover:bg-[#c5a46d] hover:text-black">{t.contactButton} ↗</a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <a href="#home" className="text-sm font-semibold tracking-[0.2em]">MONARCH <span className="text-[#c5a46d]">DIGITAL</span></a>
          <p className="text-xs text-white/35">© 2026 MONARCH DIGITAL. {t.rights}</p>
          <a href="#home" className="text-[9px] tracking-[0.2em] text-[#c5a46d]">{t.back} ↑</a>
        </div>
      </footer>
    </main>
  );
}
