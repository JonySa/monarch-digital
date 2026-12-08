
"use client";

import { useState } from "react";

const content = {
  EN: {
    back: "BACK TO HOME",
    eyebrow: "WHAT WE OFFER",
    title: "Digital services.",
    titleAccent: "Designed to move you forward.",
    intro: "From your first website to a complete digital presence, we build solutions that help your business stand out and grow.",
    number: "OUR SERVICES",
    included: "WHAT'S INCLUDED",
    cta: "HAVE A PROJECT IN MIND?",
    ctaText: "Let's discuss how we can bring your ideas to life.",
    button: "START A PROJECT",
    services: [
      {
        title: "Website Development",
        subtitle: "A digital presence that makes a lasting impression.",
        description: "We design and develop modern, responsive websites from scratch. Every project is built around your brand, your goals and the experience you want to offer your customers.",
        bullets: ["Custom design tailored to your brand", "Responsive layouts for mobile, tablet and desktop", "Modern development with Next.js and React", "Clear navigation and user-friendly structure", "Performance-focused implementation"],
        image: "/images/02-hero-devices.png",
        alt: "Modern website displayed across digital devices"
      },
      {
        title: "Google Visibility & SEO",
        subtitle: "Make it easier for customers to discover your business.",
        description: "A professional website needs to be discoverable. We help establish the technical foundations for search visibility and connect your website with Google's essential tools.",
        bullets: ["Google Search Console configuration", "Website ownership verification", "Sitemap submission and indexing setup", "Metadata and page structure optimization", "Technical SEO foundations"],
        image: "/images/01-hero-office-dev.png",
        alt: "Digital workspace for website development and optimization"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Put your business on the map.",
        description: "We help local businesses establish and improve their presence on Google. A well-configured Business Profile makes it easier for potential customers to find essential business information.",
        bullets: ["Google Business Profile setup", "Business information configuration", "Service and category organization", "Business description and profile optimization", "Guidance for Google Maps visibility"],
        image: "/images/05-contact-landmark.png",
        alt: "Professional business location and digital presence"
      },
      {
        title: "Specialized Websites",
        subtitle: "Purpose-built platforms for specific industries.",
        description: "Some businesses need more than a standard website. We create tailored digital experiences for transport, logistics, professional services and local businesses, shaped around their actual workflows and needs.",
        bullets: ["Industry-specific website structure", "Custom service and project presentation", "Tailored contact and inquiry sections", "Multilingual website options", "Design adapted to your business identity"],
        image: "/images/03-selected-work-truck.png",
        alt: "Transport and logistics business project"
      },
      {
        title: "Deployment & Hosting",
        subtitle: "From development to a live website.",
        description: "We take care of the technical steps required to publish your website. From source code management to deployment and domain configuration, we help bring your project online.",
        bullets: ["GitHub repository configuration", "Deployment with Vercel", "Custom domain connection", "HTTPS and deployment checks", "Ongoing updates and maintenance options"],
        image: "/images/06-dark-gold-texture.png",
        alt: "Dark premium digital technology background"
      },
      {
        title: "Digital Consulting",
        subtitle: "Clear direction for your next digital step.",
        description: "Not sure where to start? We help you understand the available options, choose suitable technologies and turn your business goals into a practical digital plan.",
        bullets: ["Website and online presence guidance", "Technology and platform recommendations", "Digital project planning", "Practical technical explanations", "Guidance on improving existing websites"],
        image: "/images/04-the-studio.png",
        alt: "Creative digital studio workspace"
      }
    ]
  },
  DE: {
    back: "ZURÜCK ZUR STARTSEITE",
    eyebrow: "UNSERE LEISTUNGEN",
    title: "Digitale Leistungen.",
    titleAccent: "Für Ihren nächsten Schritt.",
    intro: "Von der ersten Website bis zum vollständigen digitalen Auftritt entwickeln wir Lösungen, mit denen Ihr Unternehmen sichtbar wird und wächst.",
    number: "UNSERE LEISTUNGEN",
    included: "DAS IST ENTHALTEN",
    cta: "SIE HABEN EIN PROJEKT?",
    ctaText: "Lassen Sie uns gemeinsam Ihre Ideen verwirklichen.",
    button: "PROJEKT STARTEN",
    services: [
      {
        title: "Website-Entwicklung",
        subtitle: "Ein digitaler Auftritt, der Eindruck hinterlässt.",
        description: "Wir gestalten und entwickeln moderne, responsive Websites von Grund auf. Jedes Projekt orientiert sich an Ihrer Marke, Ihren Zielen und dem Erlebnis, das Sie Ihren Kunden bieten möchten.",
        bullets: ["Individuelles Design passend zu Ihrer Marke", "Responsive Darstellung auf Smartphone, Tablet und Desktop", "Moderne Entwicklung mit Next.js und React", "Übersichtliche Navigation und benutzerfreundliche Struktur", "Performance-orientierte Umsetzung"],
        image: "/images/02-hero-devices.png",
        alt: "Moderne Website auf verschiedenen digitalen Geräten"
      },
      {
        title: "Google-Sichtbarkeit & SEO",
        subtitle: "Machen Sie Ihr Unternehmen leichter auffindbar.",
        description: "Eine professionelle Website sollte auch gefunden werden. Wir schaffen technische Grundlagen für die Sichtbarkeit in Suchmaschinen und verbinden Ihre Website mit wichtigen Google-Diensten.",
        bullets: ["Einrichtung der Google Search Console", "Bestätigung der Website-Inhaberschaft", "Sitemap-Einreichung und Indexierung", "Optimierung von Metadaten und Seitenstruktur", "Technische SEO-Grundlagen"],
        image: "/images/01-hero-office-dev.png",
        alt: "Digitaler Arbeitsplatz für Website-Entwicklung und Optimierung"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Bringen Sie Ihr Unternehmen auf die Karte.",
        description: "Wir unterstützen lokale Unternehmen beim Aufbau und bei der Verbesserung ihrer Präsenz auf Google. Ein gut gepflegtes Unternehmensprofil erleichtert potenziellen Kunden den Zugang zu wichtigen Informationen.",
        bullets: ["Einrichtung des Google-Unternehmensprofils", "Konfiguration der Unternehmensdaten", "Organisation von Leistungen und Kategorien", "Unternehmensbeschreibung und Profiloptimierung", "Unterstützung bei der Sichtbarkeit auf Google Maps"],
        image: "/images/05-contact-landmark.png",
        alt: "Professioneller Unternehmensstandort und digitaler Auftritt"
      },
      {
        title: "Spezialisierte Websites",
        subtitle: "Individuelle Plattformen für bestimmte Branchen.",
        description: "Manche Unternehmen benötigen mehr als eine klassische Website. Wir entwickeln maßgeschneiderte digitale Lösungen für Transport, Logistik, professionelle Dienstleistungen und lokale Unternehmen.",
        bullets: ["Branchenspezifische Website-Struktur", "Individuelle Präsentation von Leistungen und Projekten", "Angepasste Kontakt- und Anfragebereiche", "Mehrsprachige Website-Optionen", "Design passend zur Unternehmensidentität"],
        image: "/images/03-selected-work-truck.png",
        alt: "Digitales Projekt für Transport und Logistik"
      },
      {
        title: "Deployment & Hosting",
        subtitle: "Von der Entwicklung bis zur veröffentlichten Website.",
        description: "Wir übernehmen die technischen Schritte zur Veröffentlichung Ihrer Website. Von der Verwaltung des Quellcodes bis zum Deployment und zur Domain-Konfiguration begleiten wir Ihr Projekt online.",
        bullets: ["Einrichtung eines GitHub-Repositories", "Veröffentlichung über Vercel", "Verbindung einer eigenen Domain", "HTTPS- und Deployment-Prüfungen", "Optionen für Updates und Wartung"],
        image: "/images/06-dark-gold-texture.png",
        alt: "Dunkler, hochwertiger digitaler Technologiehintergrund"
      },
      {
        title: "Digitale Beratung",
        subtitle: "Die richtige Orientierung für Ihren nächsten digitalen Schritt.",
        description: "Sie wissen noch nicht, wo Sie anfangen sollen? Wir helfen Ihnen, Möglichkeiten zu verstehen, passende Technologien auszuwählen und Ihre Geschäftsziele in einen praktischen digitalen Plan umzusetzen.",
        bullets: ["Beratung zu Website und Online-Präsenz", "Empfehlungen zu Technologien und Plattformen", "Planung digitaler Projekte", "Praktische technische Erklärungen", "Unterstützung bei der Verbesserung bestehender Websites"],
        image: "/images/04-the-studio.png",
        alt: "Kreativer Arbeitsplatz eines Digitalstudios"
      }
    ]
  },
  RO: {
    back: "ÎNAPOI LA PAGINA PRINCIPALĂ",
    eyebrow: "CE OFERIM",
    title: "Servicii digitale.",
    titleAccent: "Construite pentru următorul tău pas.",
    intro: "De la primul website până la o prezență digitală completă, construim soluții care ajută afacerea ta să se remarce și să crească.",
    number: "SERVICIILE NOASTRE",
    included: "CE INCLUDE SERVICIUL",
    cta: "AI UN PROIECT ÎN MINTE?",
    ctaText: "Hai să discutăm cum putem transforma ideile tale în realitate.",
    button: "ÎNCEPE UN PROIECT",
    services: [
      {
        title: "Creare website-uri",
        subtitle: "O prezență digitală care lasă o impresie puternică.",
        description: "Proiectăm și dezvoltăm website-uri moderne și responsive, create de la zero. Fiecare proiect este construit în jurul brandului, obiectivelor și experienței pe care dorești să o oferi clienților tăi.",
        bullets: ["Design personalizat pentru identitatea afacerii", "Adaptare pentru mobil, tabletă și desktop", "Dezvoltare modernă cu Next.js și React", "Navigare clară și structură ușor de utilizat", "Implementare orientată spre performanță"],
        image: "/images/02-hero-devices.png",
        alt: "Website modern prezentat pe mai multe dispozitive"
      },
      {
        title: "Vizibilitate Google & SEO",
        subtitle: "Ajutăm clienții să îți descopere afacerea.",
        description: "Un website profesional trebuie să poată fi descoperit. Pregătim fundația tehnică pentru vizibilitatea în motoarele de căutare și conectăm website-ul la instrumentele esențiale Google.",
        bullets: ["Configurare Google Search Console", "Verificarea proprietății website-ului", "Trimiterea sitemap-ului și configurarea indexării", "Optimizarea metadatelor și structurii paginilor", "Fundamente tehnice SEO"],
        image: "/images/01-hero-office-dev.png",
        alt: "Spațiu digital de lucru pentru dezvoltare și optimizare web"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Aducem afacerea ta pe hartă.",
        description: "Ajutăm afacerile locale să își creeze și să își îmbunătățească prezența pe Google. Un profil de companie configurat corect le oferă potențialilor clienți acces mai ușor la informațiile importante.",
        bullets: ["Crearea profilului Google Business", "Configurarea informațiilor companiei", "Organizarea serviciilor și categoriilor", "Descrierea și optimizarea profilului", "Îndrumare pentru vizibilitatea în Google Maps"],
        image: "/images/05-contact-landmark.png",
        alt: "Locație profesională și prezență digitală pentru afaceri"
      },
      {
        title: "Website-uri specializate",
        subtitle: "Platforme personalizate pentru domenii specifice.",
        description: "Unele afaceri au nevoie de mai mult decât un website obișnuit. Creăm soluții digitale adaptate pentru transport, logistică, servicii profesionale și afaceri locale, în funcție de activitatea și nevoile reale ale companiei.",
        bullets: ["Structură adaptată domeniului de activitate", "Prezentarea personalizată a serviciilor și proiectelor", "Secțiuni de contact și solicitare ofertă", "Opțiuni pentru website-uri multilingve", "Design adaptat identității afacerii"],
        image: "/images/03-selected-work-truck.png",
        alt: "Proiect digital pentru o companie de transport și logistică"
      },
      {
        title: "Publicare & Hosting",
        subtitle: "De la dezvoltare la un website online.",
        description: "Ne ocupăm de pașii tehnici necesari publicării website-ului. De la gestionarea codului sursă până la publicare și configurarea domeniului, te ajutăm să îți aduci proiectul online.",
        bullets: ["Configurare repository GitHub", "Publicare website prin Vercel", "Conectarea domeniului propriu", "Verificări HTTPS și publicare", "Opțiuni pentru actualizări și mentenanță"],
        image: "/images/06-dark-gold-texture.png",
        alt: "Fundal digital elegant, în tonuri închise și aurii"
      },
      {
        title: "Consultanță digitală",
        subtitle: "Direcție clară pentru următorul pas digital.",
        description: "Nu știi de unde să începi? Te ajutăm să înțelegi opțiunile disponibile, să alegi tehnologiile potrivite și să transformi obiectivele afacerii într-un plan digital practic.",
        bullets: ["Îndrumare pentru website și prezența online", "Recomandări de tehnologii și platforme", "Planificarea proiectelor digitale", "Explicații tehnice practice", "Recomandări pentru îmbunătățirea website-urilor existente"],
        image: "/images/04-the-studio.png",
        alt: "Spațiu creativ de lucru al unui studio digital"
      }
    ]
  }
};

export default function ServicesPage() {
  const [language, setLanguage] = useState<"EN" | "DE" | "RO">("EN");
  const t = content[language];

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0b] text-[#eeeae2] selection:bg-[#c5a46d] selection:text-black">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">

          <a href="/" className="group flex items-center gap-2">
            <span className="text-3xl text-[#c5a46d]">♛</span>
            <span className="flex flex-col leading-[0.85]">
              <span className="text-sm font-semibold tracking-[0.13em]">MONARCH</span>
              <span className="mt-1 text-[8px] tracking-[0.38em] text-[#c5a46d]">DIGITAL</span>
            </span>
          </a>

          <div className="flex items-center gap-4">
            <div className="flex gap-3 text-[10px] font-semibold tracking-widest">
              {(["EN", "DE", "RO"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`transition ${language === lang ? "text-[#c5a46d]" : "text-white/40 hover:text-white"}`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <a href="/" className="hidden border-l border-white/15 pl-4 text-[9px] tracking-[0.16em] text-white/55 transition hover:text-[#c5a46d] sm:block">
              {t.back}
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-440px items-center overflow-hidden border-b border-white/10 px-6 py-24 lg:min-h-540px lg:px-10">
        <img
          src="/images/07-hero-office-wide.png"
          alt="MONARCH DIGITAL premium digital studio"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#080808] via-[#080808]/85 to-[#080808]/45" />
        <div className="absolute inset-0 bg-linear-to-t from-[#0b0b0b] via-transparent to-black/20" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-6 flex items-center gap-4 text-[9px] font-bold tracking-[0.35em] text-[#c5a46d]">
            <span className="h-px w-10 bg-[#c5a46d]" />
            {t.eyebrow}
          </p>

          <h1 className="max-w-4xl text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {t.title}
            <span className="mt-2 block font-medium text-[#c5a46d]">
              {t.titleAccent}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/60 md:text-base">
            {t.intro}
          </p>

          <a href="#service-01" className="mt-9 inline-flex items-center gap-4 border-b border-[#c5a46d]/60 pb-3 text-[9px] font-bold tracking-[0.2em] text-[#c5a46d] transition hover:text-white">
            {t.number} <span>↓</span>
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex items-center gap-5">
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-[9px] tracking-[0.3em] text-white/35">
              MONARCH DIGITAL
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          {t.services.map((service, i) => (
            <article
              id={`service-${String(i + 1).padStart(2, "0")}`}
              key={service.title}
              className={`grid scroll-mt-28 items-center gap-9 border-b border-white/10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24 ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >

              {/* IMAGE */}
              <div className="group relative aspect-4/3 overflow-hidden border border-[#c5a46d]/20 bg-[#111]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10" />
                <div className="absolute inset-4 border border-white/10 transition duration-500 group-hover:border-[#c5a46d]/50" />
                <span className="absolute bottom-7 left-7 text-5xl font-light text-white/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-7 top-7 text-[9px] tracking-[0.25em] text-[#c5a46d]">
                  MONARCH / {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* TEXT */}
              <div className="py-2">
                <p className="mb-5 text-[9px] font-bold tracking-[0.35em] text-[#c5a46d]">
                  {t.number} / {String(i + 1).padStart(2, "0")}
                </p>

                <h2 className="text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {service.title}
                </h2>

                <h3 className="mt-4 text-sm font-medium leading-7 text-[#c5a46d]">
                  {service.subtitle}
                </h3>

                <p className="mt-6 text-sm leading-8 text-white/55">
                  {service.description}
                </p>

                <div className="mt-8">
                  <p className="mb-5 text-[9px] font-bold tracking-[0.25em] text-white/70">
                    {t.included}
                  </p>

                  <ul className="space-y-3">
                    {service.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-xs leading-6 text-white/50">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c5a46d]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="/#contact"
                  className="mt-9 inline-flex items-center gap-3 border-b border-[#c5a46d]/60 pb-3 text-[9px] font-bold tracking-[0.18em] text-[#c5a46d] transition hover:text-white"
                >
                  {t.button} <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-24 text-center lg:py-32">
        <div className="absolute left-1/2 top-1/2 h-420px w-420px -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />
        <div className="absolute left-1/2 top-1/2 h-300px w-300px -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />

        <div className="relative mx-auto max-w-2xl">
          <p className="mb-6 text-[9px] font-bold tracking-[0.35em] text-[#c5a46d]">
            MONARCH DIGITAL
          </p>
          <h2 className="text-3xl font-light sm:text-5xl">
            {t.cta}
          </h2>
          <p className="mt-6 text-sm leading-7 text-white/50">
            {t.ctaText}
          </p>
          <a href="/#contact" className="mt-9 inline-flex bg-[#c5a46d] px-8 py-4 text-[9px] font-bold tracking-[0.18em] text-black transition hover:bg-[#e0c18c]">
            {t.button} ↗
          </a>
          <a href="/" className="mt-7 block text-[9px] tracking-[0.18em] text-white/40 transition hover:text-[#c5a46d]">
            ← {t.back}
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <a href="/" className="text-xs font-semibold tracking-[0.2em]">
            MONARCH <span className="text-[#c5a46d]">DIGITAL</span>
          </a>
          <p className="text-[10px] text-white/30">
            © 2026 MONARCH DIGITAL. {t.back === "BACK TO HOME" ? "All rights reserved." : t.back === "ZURÜCK ZUR STARTSEITE" ? "Alle Rechte vorbehalten." : "Toate drepturile rezervate."}
          </p>
        </div>
      </footer>

    </main>
  );
}
