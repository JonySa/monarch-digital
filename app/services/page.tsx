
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
        image: "/images/1.jpeg",
        alt: "Modern website displayed across digital devices"
      },
      {
        title: "Google Visibility & SEO",
        subtitle: "Make it easier for customers to discover your business.",
        description: "A professional website needs to be discoverable. We help establish the technical foundations for search visibility and connect your website with Google's essential tools.",
        bullets: ["Google Search Console configuration", "Website ownership verification", "Sitemap submission and indexing setup", "Metadata and page structure optimization", "Technical SEO foundations"],
        image: "/images/2.jpeg",
        alt: "Digital workspace for website development and optimization"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Put your business on the map.",
        description: "We help local businesses establish and improve their presence on Google. A well-configured Business Profile makes it easier for potential customers to find essential business information.",
        bullets: ["Google Business Profile setup", "Business information configuration", "Service and category organization", "Business description and profile optimization", "Guidance for Google Maps visibility"],
        image: "/images/3.jpeg",
        alt: "Professional business location and digital presence"
      },
      {
        title: "Specialized Websites",
        subtitle: "Purpose-built platforms for specific industries.",
        description: "Some businesses need more than a standard website. We create tailored digital experiences for transport, logistics, professional services and local businesses, shaped around their actual workflows and needs.",
        bullets: ["Industry-specific website structure", "Custom service and project presentation", "Tailored contact and inquiry sections", "Multilingual website options", "Design adapted to your business identity"],
        image: "/images/4.jpeg",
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
      ,
      {
        title: "Logo Design & Branding",
        subtitle: "A distinctive identity for your business.",
        description: "We create clean, memorable visual identities that help your business stand out. From logo concepts to consistent brand elements, we design visuals that communicate your values and make your brand recognizable.",
        bullets: [
          "Custom logo design",
          "Brand colors and typography",
          "Visual identity development",
          "Logo variations for digital and print use",
          "Consistent branding across platforms"
        ],
        image: "/images/Logo%20Design%20%26%20Branding.jpeg",
        alt: "Creative studio and visual brand design"
      },
      {
        title: "Business Cards & Print Design",
        subtitle: "Professional materials that make a lasting impression.",
        description: "We design elegant business cards and practical print materials that represent your company professionally. Every design is tailored to your brand identity and prepared for professional printing.",
        bullets: [
          "Custom business card design",
          "Front and back layouts",
          "Print-ready design files",
          "Consistent colors and typography",
          "Design adapted to your brand identity"
        ],
        image: "/images/Business%20Cards%20%26%20Print%20Design.jpeg",
        alt: "Premium dark and gold visual design"
      },
      {
        title: "QR Code Solutions",
        subtitle: "Connect your physical presence with the digital world.",
        description: "We create customized QR code solutions that make it easier for customers to access your website, contact details, services or online profiles with a simple scan.",
        bullets: [
          "Custom QR codes for websites",
          "QR codes for business cards and print materials",
          "Direct links to contact information",
          "Links to Google Business and social profiles",
          "Testing and delivery in digital and print formats"
        ],
        image: "/images/QR%20Code%20Solutions.jpeg",
        alt: "Digital devices representing connected online services"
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
       image: "/images/1.jpeg",
        alt: "Moderne Website auf verschiedenen digitalen Geräten"
      },
      {
        title: "Google-Sichtbarkeit & SEO",
        subtitle: "Machen Sie Ihr Unternehmen leichter auffindbar.",
        description: "Eine professionelle Website sollte auch gefunden werden. Wir schaffen technische Grundlagen für die Sichtbarkeit in Suchmaschinen und verbinden Ihre Website mit wichtigen Google-Diensten.",
        bullets: ["Einrichtung der Google Search Console", "Bestätigung der Website-Inhaberschaft", "Sitemap-Einreichung und Indexierung", "Optimierung von Metadaten und Seitenstruktur", "Technische SEO-Grundlagen"],
       image: "/images/2.jpeg",
        alt: "Digitaler Arbeitsplatz für Website-Entwicklung und Optimierung"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Bringen Sie Ihr Unternehmen auf die Karte.",
        description: "Wir unterstützen lokale Unternehmen beim Aufbau und bei der Verbesserung ihrer Präsenz auf Google. Ein gut gepflegtes Unternehmensprofil erleichtert potenziellen Kunden den Zugang zu wichtigen Informationen.",
        bullets: ["Einrichtung des Google-Unternehmensprofils", "Konfiguration der Unternehmensdaten", "Organisation von Leistungen und Kategorien", "Unternehmensbeschreibung und Profiloptimierung", "Unterstützung bei der Sichtbarkeit auf Google Maps"],
       image: "/images/3.jpeg",
        alt: "Professioneller Unternehmensstandort und digitaler Auftritt"
      },
      {
        title: "Spezialisierte Websites",
        subtitle: "Individuelle Plattformen für bestimmte Branchen.",
        description: "Manche Unternehmen benötigen mehr als eine klassische Website. Wir entwickeln maßgeschneiderte digitale Lösungen für Transport, Logistik, professionelle Dienstleistungen und lokale Unternehmen.",
        bullets: ["Branchenspezifische Website-Struktur", "Individuelle Präsentation von Leistungen und Projekten", "Angepasste Kontakt- und Anfragebereiche", "Mehrsprachige Website-Optionen", "Design passend zur Unternehmensidentität"],
       image: "/images/4.jpeg",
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

      ,
      {
        title: "Logo-Design & Branding",
        subtitle: "Eine unverwechselbare Identität für Ihr Unternehmen.",
        description: "Wir gestalten klare und einprägsame visuelle Identitäten, mit denen sich Ihr Unternehmen von anderen abhebt. Von Logo-Konzepten bis zu einheitlichen Markenelementen entwickeln wir Designs, die Ihre Werte vermitteln und Ihre Marke wiedererkennbar machen.",
        bullets: [
          "Individuelles Logo-Design",
          "Markenfarben und Typografie",
          "Entwicklung einer visuellen Identität",
          "Logo-Varianten für digitale und gedruckte Medien",
          "Einheitliches Branding auf verschiedenen Plattformen"
        ],
        image: "/images/Logo%20Design%20%26%20Branding.jpeg",
        alt: "Kreatives Studio und visuelles Markendesign"
      },
      {
        title: "Visitenkarten & Druckdesign",
        subtitle: "Professionelle Materialien mit bleibendem Eindruck.",
        description: "Wir gestalten elegante Visitenkarten und praktische Druckmaterialien, die Ihr Unternehmen professionell präsentieren. Jedes Design wird an Ihre Markenidentität angepasst und für den professionellen Druck vorbereitet.",
        bullets: [
          "Individuelles Visitenkartendesign",
          "Gestaltung von Vorder- und Rückseite",
          "Druckfertige Design-Dateien",
          "Einheitliche Farben und Typografie",
          "Design passend zu Ihrer Markenidentität"
        ],
        image: "/images/Business%20Cards%20%26%20Print%20Design.jpeg",
        alt: "Hochwertiges Design in dunklen und goldenen Farbtönen"
      },
      {
        title: "QR-Code-Lösungen",
        subtitle: "Verbinden Sie Ihre Präsenz vor Ort mit der digitalen Welt.",
        description: "Wir erstellen individuelle QR-Code-Lösungen, mit denen Kunden Ihre Website, Kontaktdaten, Dienstleistungen oder Online-Profile einfach per Scan aufrufen können.",
        bullets: [
          "Individuelle QR-Codes für Websites",
          "QR-Codes für Visitenkarten und Druckmaterialien",
          "Direkte Links zu Kontaktdaten",
          "Links zu Google Business und sozialen Profilen",
          "Prüfung und Bereitstellung für digitale und gedruckte Formate"
        ],
        image: "/images/QR%20Code%20Solutions.jpeg",
        alt: "Digitale Geräte als Symbol für vernetzte Online-Dienste"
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
       image: "/images/1.jpeg",
        alt: "Website modern prezentat pe mai multe dispozitive"
      },
      {
        title: "Vizibilitate Google & SEO",
        subtitle: "Ajutăm clienții să îți descopere afacerea.",
        description: "Un website profesional trebuie să poată fi descoperit. Pregătim fundația tehnică pentru vizibilitatea în motoarele de căutare și conectăm website-ul la instrumentele esențiale Google.",
        bullets: ["Configurare Google Search Console", "Verificarea proprietății website-ului", "Trimiterea sitemap-ului și configurarea indexării", "Optimizarea metadatelor și structurii paginilor", "Fundamente tehnice SEO"],
       image: "/images/2.jpeg",
        alt: "Spațiu digital de lucru pentru dezvoltare și optimizare web"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Aducem afacerea ta pe hartă.",
        description: "Ajutăm afacerile locale să își creeze și să își îmbunătățească prezența pe Google. Un profil de companie configurat corect le oferă potențialilor clienți acces mai ușor la informațiile importante.",
        bullets: ["Crearea profilului Google Business", "Configurarea informațiilor companiei", "Organizarea serviciilor și categoriilor", "Descrierea și optimizarea profilului", "Îndrumare pentru vizibilitatea în Google Maps"],
       image: "/images/3.jpeg",
        alt: "Locație profesională și prezență digitală pentru afaceri"
      },
      {
        title: "Website-uri specializate",
        subtitle: "Platforme personalizate pentru domenii specifice.",
        description: "Unele afaceri au nevoie de mai mult decât un website obișnuit. Creăm soluții digitale adaptate pentru transport, logistică, servicii profesionale și afaceri locale, în funcție de activitatea și nevoile reale ale companiei.",
        bullets: ["Structură adaptată domeniului de activitate", "Prezentarea personalizată a serviciilor și proiectelor", "Secțiuni de contact și solicitare ofertă", "Opțiuni pentru website-uri multilingve", "Design adaptat identității afacerii"],
        image: "/images/4.jpeg",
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

      ,
      {
        title: "Creare logo și branding",
        subtitle: "O identitate vizuală distinctă pentru afacerea ta.",
        description: "Creăm identități vizuale moderne și memorabile care ajută afacerea ta să se remarce. De la concepte de logo până la elemente vizuale coerente, realizăm designuri care transmit valorile și personalitatea brandului tău.",
        bullets: [
          "Creare logo personalizat",
          "Alegerea culorilor și fonturilor brandului",
          "Dezvoltarea identității vizuale",
          "Variante de logo pentru digital și print",
          "Branding coerent pe toate platformele"
        ],
        image: "/images/Logo%20Design%20%26%20Branding.jpeg",
        alt: "Studio creativ și design de identitate vizuală"
      },
      {
        title: "Cărți de vizită și design pentru print",
        subtitle: "Materiale profesionale care lasă o impresie memorabilă.",
        description: "Realizăm designuri elegante pentru cărți de vizită și materiale tipărite care prezintă afacerea ta într-un mod profesionist. Fiecare design este adaptat identității brandului și pregătit pentru tipărire.",
        bullets: [
          "Design personalizat pentru cărți de vizită",
          "Design față-verso",
          "Fișiere pregătite pentru tipărire",
          "Culori și fonturi coerente",
          "Design adaptat identității afacerii"
        ],
        image: "/images/Business%20Cards%20%26%20Print%20Design.jpeg",
        alt: "Design premium în nuanțe închise și aurii"
      },
      {
        title: "Soluții cu coduri QR",
        subtitle: "Conectează prezența fizică a afacerii cu lumea digitală.",
        description: "Creăm soluții personalizate cu coduri QR prin care clienții pot accesa rapid website-ul, datele de contact, serviciile sau profilurile online ale afacerii tale, printr-o simplă scanare.",
        bullets: [
          "Coduri QR pentru website-uri",
          "Coduri QR pentru cărți de vizită și materiale tipărite",
          "Linkuri directe către datele de contact",
          "Linkuri către Google Business și rețele sociale",
          "Testare și livrare în format digital și pentru print"
        ],
       image: "/images/QR%20Code%20Solutions.jpeg",
        alt: "Dispozitive digitale care ilustrează servicii online conectate"
      }

    ]
  },

  FR: {
    back: "RETOUR À L'ACCUEIL",
    eyebrow: "NOS SERVICES",
    title: "Services numériques.",
    titleAccent: "Pour faire avancer votre activité.",
    intro: "De votre premier site web à une présence numérique complète, nous créons des solutions qui aident votre entreprise à se démarquer et à se développer.",
    number: "NOS SERVICES",
    included: "CE QUI EST INCLUS",
    cta: "VOUS AVEZ UN PROJET EN TÊTE ?",
    ctaText: "Discutons de la manière de concrétiser vos idées.",
    button: "DÉMARRER UN PROJET",
    services: [
      {
        title: "Création de sites web",
        subtitle: "Une présence numérique qui fait la différence.",
        description: "Nous concevons et développons des sites web modernes et responsives, créés de zéro. Chaque projet est adapté à votre marque, à vos objectifs et à l'expérience que vous souhaitez offrir à vos clients.",
        bullets: ["Design personnalisé adapté à votre marque", "Adaptation aux mobiles, tablettes et ordinateurs", "Développement moderne avec Next.js et React", "Navigation claire et structure intuitive", "Mise en œuvre axée sur les performances"],
       image: "/images/1.jpeg",
        alt: "Site web moderne présenté sur plusieurs appareils"
      },
      {
        title: "Visibilité Google & SEO",
        subtitle: "Facilitez la découverte de votre entreprise.",
        description: "Un site web professionnel doit aussi être visible. Nous préparons les bases techniques nécessaires à la visibilité dans les moteurs de recherche et connectons votre site aux outils essentiels de Google.",
        bullets: ["Configuration de Google Search Console", "Vérification de la propriété du site web", "Envoi du sitemap et configuration de l'indexation", "Optimisation des métadonnées et de la structure des pages", "Bases techniques du SEO"],
        image: "/images/2.jpeg",
        alt: "Espace de travail numérique dédié au développement et à l'optimisation web"
      },
      {
        title: "Google Business & Maps",
        subtitle: "Faites apparaître votre entreprise sur la carte.",
        description: "Nous aidons les entreprises locales à créer et à améliorer leur présence sur Google. Un profil d'entreprise bien configuré permet aux clients potentiels de trouver plus facilement les informations essentielles.",
        bullets: ["Création du profil Google Business", "Configuration des informations de l'entreprise", "Organisation des services et des catégories", "Rédaction et optimisation de la description", "Accompagnement pour la visibilité sur Google Maps"],
        image: "/images/3.jpeg",
        alt: "Emplacement professionnel et présence numérique d'une entreprise"
      },
      {
        title: "Sites web spécialisés",
        subtitle: "Des plateformes adaptées à des secteurs spécifiques.",
        description: "Certaines entreprises ont besoin de plus qu'un site web classique. Nous créons des solutions numériques adaptées au transport, à la logistique, aux services professionnels et aux entreprises locales.",
        bullets: ["Structure adaptée au secteur d'activité", "Présentation personnalisée des services et projets", "Sections de contact et de demande de devis", "Options de sites web multilingues", "Design adapté à l'identité de l'entreprise"],
        image: "/images/4.jpeg",
        alt: "Projet numérique pour une entreprise de transport et de logistique"
      },
      {
        title: "Déploiement & Hébergement",
        subtitle: "Du développement à la mise en ligne.",
        description: "Nous prenons en charge les étapes techniques nécessaires à la publication de votre site web. De la gestion du code source au déploiement et à la configuration du domaine, nous vous aidons à mettre votre projet en ligne.",
        bullets: ["Configuration du dépôt GitHub", "Publication du site avec Vercel", "Connexion de votre propre domaine", "Vérifications HTTPS et du déploiement", "Options de mises à jour et de maintenance"],
        image: "/images/06-dark-gold-texture.png",
        alt: "Fond numérique élégant dans des tons sombres et dorés"
      },
      {
        title: "Conseil numérique",
        subtitle: "Une orientation claire pour votre prochain projet numérique.",
        description: "Vous ne savez pas par où commencer ? Nous vous aidons à comprendre les options disponibles, à choisir les technologies adaptées et à transformer vos objectifs commerciaux en un plan numérique concret.",
        bullets: ["Conseils pour votre site web et votre présence en ligne", "Recommandations de technologies et de plateformes", "Planification de projets numériques", "Explications techniques pratiques", "Conseils pour améliorer les sites web existants"],
        image: "/images/04-the-studio.png",
        alt: "Espace de travail créatif d'un studio numérique"
      }

      ,
      {
        title: "Création de logo & identité de marque",
        subtitle: "Une identité visuelle unique pour votre entreprise.",
        description: "Nous créons des identités visuelles modernes et mémorables qui permettent à votre entreprise de se démarquer. Des concepts de logo aux éléments graphiques cohérents, nous concevons des visuels qui reflètent vos valeurs et rendent votre marque reconnaissable.",
        bullets: [
          "Création de logo personnalisé",
          "Couleurs et typographies de marque",
          "Développement de l'identité visuelle",
          "Variantes de logo pour le numérique et l'impression",
          "Identité de marque cohérente sur toutes les plateformes"
        ],
        image: "/images/Logo%20Design%20%26%20Branding.jpeg",
        alt: "Studio créatif et conception d'identité visuelle"
      },
      {
        title: "Cartes de visite & design imprimé",
        subtitle: "Des supports professionnels qui marquent les esprits.",
        description: "Nous concevons des cartes de visite élégantes et des supports imprimés pratiques qui présentent votre entreprise de manière professionnelle. Chaque création respecte votre identité de marque et est préparée pour l'impression.",
        bullets: [
          "Création de cartes de visite personnalisées",
          "Mise en page recto verso",
          "Fichiers prêts pour l'impression",
          "Couleurs et typographies cohérentes",
          "Design adapté à votre identité de marque"
        ],
        image: "/images/Business%20Cards%20%26%20Print%20Design.jpeg",
        alt: "Design haut de gamme dans des tons sombres et dorés"
      },
      {
        title: "Solutions de codes QR",
        subtitle: "Reliez votre présence physique au monde numérique.",
        description: "Nous créons des solutions QR personnalisées qui permettent à vos clients d'accéder facilement à votre site web, à vos coordonnées, à vos services ou à vos profils en ligne en un simple scan.",
        bullets: [
          "Codes QR pour sites web",
          "Codes QR pour cartes de visite et supports imprimés",
          "Liens directs vers vos coordonnées",
          "Liens vers Google Business et les réseaux sociaux",
          "Vérification et livraison aux formats numérique et imprimable"
        ],
       image: "/images/QR%20Code%20Solutions.jpeg",
        alt: "Appareils numériques illustrant des services en ligne connectés"
      }

    ]
  }

};

export default function ServicesPage() {
  const [language, setLanguage] = useState<"EN" | "DE" | "RO" | "FR">("EN");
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
              {(["EN", "DE", "RO", "FR"] as const).map((lang) => (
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
                  className="absolute inset-4 !h-[calc(100%-2rem)] !w-[calc(100%-2rem)] object-contain p-2 transition duration-700 group-hover:scale-[1.02]"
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
  <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />
  <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a46d]/10" />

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

    <a
      href="/#contact"
      className="mt-9 inline-flex bg-[#c5a46d] px-8 py-4 text-[9px] font-bold tracking-[0.18em] text-black transition hover:bg-[#e0c18c]"
    >
      {t.button} ↗
    </a>

    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <a
        href="mailto:jony06037@gmail.com"
        className="inline-flex w-full max-w-[250px] items-center justify-center gap-3 border border-[#c5a46d]/50 px-6 py-4 text-[9px] font-bold tracking-[0.18em] text-[#c5a46d] transition duration-300 hover:bg-[#c5a46d] hover:text-black"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        EMAIL US
        <span>↗</span>
      </a>

      <a
        href="https://wa.me/40793620876"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full max-w-[250px] items-center justify-center gap-3 border border-[#c5a46d]/50 px-6 py-4 text-[9px] font-bold tracking-[0.18em] text-[#c5a46d] transition duration-300 hover:bg-[#c5a46d] hover:text-black"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.49-8.42ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.51-1.79-1.69-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
        WHATSAPP
        <span>↗</span>
      </a>
    </div>

    <a
      href="/"
      className="mt-9 block text-[9px] tracking-[0.18em] text-white/40 transition hover:text-[#c5a46d]"
    >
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
