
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

const serviceIcons = ["↗", "⌕", "◎", "◇", "⌘", "✳"];

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "DE" | "RO">("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[language];

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#eeeae2] selection:bg-[#c5a46d] selection:text-black">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="group flex items-center gap-3">
            <span className="text-4xl text-[#c5a46d]">♛</span>
            <span className="flex flex-col leading-none">
              <span className="text-xl font-semibold tracking-[0.17em]">MONARCH</span>
              <span className="mt-1 text-[10px] tracking-[0.55em] text-[#c5a46d]">DIGITAL</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {t.nav.map((item, i) => (
              <a key={item} href={["#home", "#services", "#portfolio", "#about", "#contact"][i]}
                className="text-xs tracking-widest text-white/65 transition hover:text-[#c5a46d]">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex gap-2 text-xs font-semibold tracking-widest">
              {(["EN", "DE", "RO"] as const).map((lang) => (
                <button key={lang} onClick={() => setLanguage(lang)}
                  className={`transition ${language === lang ? "text-[#c5a46d]" : "text-white/35 hover:text-white"}`}>
                  {lang}
                </button>
              ))}
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl text-[#c5a46d] lg:hidden" aria-label="Toggle menu">
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-white/10 px-7 py-6 lg:hidden">
            {t.nav.map((item, i) => (
              <a key={item} href={["#home", "#services", "#portfolio", "#about", "#contact"][i]}
                onClick={() => setMenuOpen(false)} className="text-sm tracking-widest text-white/75">
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="home" className="relative flex min-h-[720px] items-center overflow-hidden px-6 py-28 lg:min-h-[790px] lg:px-10">
        <div className="absolute right-[-130px] top-16 h-[550px] w-[550px] rounded-full border border-[#c5a46d]/10" />
        <div className="absolute right-[-40px] top-28 h-[370px] w-[370px] rounded-full border border-[#c5a46d]/15" />
        <div className="absolute right-20 top-48 hidden text-[260px] text-[#c5a46d]/[0.045] lg:block">♛</div>
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-12 bg-[#c5a46d]" />
              <span className="text-[10px] font-semibold tracking-[0.35em] text-[#c5a46d]">{t.tag}</span>
            </div>
            <h1 className="text-5xl font-light leading-[1.13] tracking-tight sm:text-6xl md:text-7xl lg:text-[88px]">
              {t.hero1}<br />
              <span className="font-medium text-[#c5a46d]">{t.hero2}</span>
            </h1>
            <p className="mt-9 max-w-xl text-base leading-8 text-white/55 md:text-lg">{t.intro}</p>
            <div className="mt-12 flex flex-wrap gap-4">
              <a href="#services" className="bg-[#c5a46d] px-8 py-4 text-[10px] font-bold tracking-[0.18em] text-black transition hover:bg-[#e0c18c]">{t.explore} ↗</a>
              <a href="#contact" className="border border-white/20 px-8 py-4 text-[10px] font-bold tracking-[0.18em] transition hover:border-[#c5a46d] hover:text-[#c5a46d]">{t.contact}</a>
            </div>
          </div>
          <div className="mt-24 flex items-center gap-4 text-[9px] tracking-[0.3em] text-white/30">
            <span className="h-8 w-px bg-[#c5a46d]" />
            {t.scroll}
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-white/10 bg-[#101010] px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">{t.label}</p>
            <h2 className="text-4xl font-light leading-tight md:text-5xl">{t.servicesTitle}</h2>
            <p className="mt-6 leading-8 text-white/45">{t.servicesIntro}</p>
          </div>
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3">
            {t.services.map((service, i) => (
              <article key={service[0]} className="group min-h-[270px] bg-[#101010] p-8 transition duration-300 hover:bg-[#171613] md:p-10">
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-xs tracking-widest text-[#c5a46d]">{service[0]}</span>
                  <span className="text-3xl text-[#c5a46d]/70 transition group-hover:scale-110">{serviceIcons[i]}</span>
                </div>
                <h3 className="mb-4 text-xl font-medium">{service[1]}</h3>
                <p className="text-sm leading-7 text-white/45">{service[2]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-5 text-[10px] font-bold tracking-[0.35em] text-[#c5a46d]">{t.portfolioLabel}</p>
              <h2 className="text-4xl font-light md:text-5xl">{t.portfolioTitle}</h2>
              <p className="mt-7 max-w-lg text-sm leading-8 text-white/50">{t.portfolioText}</p>
              <a href="#contact" className="mt-9 inline-flex border-b border-[#c5a46d] pb-3 text-[10px] font-bold tracking-[0.2em] text-[#c5a46d] transition hover:text-white">{t.portfolioButton} ↗</a>
            </div>
            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden border border-[#c5a46d]/20 bg-gradient-to-br from-[#1c1a16] to-[#0b0b0b] p-10">
              <div className="absolute inset-5 border border-[#c5a46d]/10" />
              <div className="relative text-center">
                <span className="text-6xl text-[#c5a46d]">♛</span>
                <p className="mt-5 text-2xl font-semibold tracking-[0.2em]">MONARCH</p>
                <p className="mt-2 text-xs tracking-[0.65em] text-[#c5a46d]">DIGITAL</p>
                <p className="mt-8 text-[9px] tracking-[0.3em] text-white/30">CREATIVE DIGITAL EXPERIENCES</p>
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
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />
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
