
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const translations = {
  EN: {
    back: "BACK TO HOME",
    tag: "FEATURED PROJECT",
    title: "TTOM Innsbruck",
    subtitle: "A bilingual digital presence for a transport business in Austria.",
    overview: "PROJECT OVERVIEW",
    overviewTitle: "A website built around a real business.",
    overviewText:
      "TTOM Innsbruck provides transport, moving and clearance services in Austria. The goal was to create a professional online presence that clearly communicates its services and makes it easy for customers to get in touch.",
    challenge: "THE CHALLENGE",
    challengeText:
      "Present multiple transport services in a clear and accessible way, while serving customers in both German and Romanian.",
    solution: "OUR SOLUTION",
    solutionText:
      "We designed and developed a bilingual website with a responsive interface, clear service sections and practical contact options.",
    features: "KEY FEATURES",
    feature1: "Bilingual experience",
    feature1Text: "German and Romanian language support.",
    feature2: "Responsive design",
    feature2Text: "An interface adapted to mobile, tablet and desktop screens.",
    feature3: "Contact functionality",
    feature3Text: "A working contact form that helps customers send enquiries.",
    feature4: "Maps and reviews",
    feature4Text: "Google Maps and genuine customer reviews integrated into the website.",
    feature5: "Photo and video gallery",
    feature5Text: "A dedicated gallery showcasing real work and services.",
    feature6: "Consent management",
    feature6Text: "Cookie preferences controlling the loading of external content.",
    process: "FROM CONCEPT TO LAUNCH",
    processText:
      "The project combines visual design, web development, practical functionality and essential technical SEO foundations.",
    result: "THE LIVE PROJECT",
    resultText:
      "Explore the live TTOM Innsbruck website and see the project in action.",
    visit: "VISIT TTOM INNSBRUCK",
    contact: "HAVE A PROJECT IN MIND?",
    contactText:
      "Let's create a professional digital presence for your business.",
    contactButton: "START A CONVERSATION",
    footer: "INDEPENDENT DIGITAL STUDIO",
  },
  DE: {
    back: "ZUR STARTSEITE",
    tag: "AUSGEWÄHLTES PROJEKT",
    title: "TTOM Innsbruck",
    subtitle: "Ein zweisprachiger digitaler Auftritt für ein Transportunternehmen in Österreich.",
    overview: "PROJEKTÜBERSICHT",
    overviewTitle: "Eine Website für ein echtes Unternehmen.",
    overviewText:
      "TTOM Innsbruck bietet Transport-, Umzugs- und Räumungsdienstleistungen in Österreich an. Ziel war ein professioneller Online-Auftritt, der die Leistungen klar präsentiert und die Kontaktaufnahme erleichtert.",
    challenge: "DIE HERAUSFORDERUNG",
    challengeText:
      "Mehrere Transportdienstleistungen übersichtlich präsentieren und gleichzeitig Kunden auf Deutsch und Rumänisch ansprechen.",
    solution: "UNSERE LÖSUNG",
    solutionText:
      "Wir haben eine zweisprachige Website mit responsivem Design, klaren Leistungsbereichen und praktischen Kontaktmöglichkeiten entwickelt.",
    features: "WICHTIGE FUNKTIONEN",
    feature1: "Zweisprachige Website",
    feature1Text: "Unterstützung für Deutsch und Rumänisch.",
    feature2: "Responsives Design",
    feature2Text: "Eine Oberfläche für Mobilgeräte, Tablets und Desktop.",
    feature3: "Kontaktfunktion",
    feature3Text: "Ein funktionierendes Kontaktformular für Kundenanfragen.",
    feature4: "Karten und Bewertungen",
    feature4Text: "Google Maps und echte Kundenbewertungen.",
    feature5: "Foto- und Videogalerie",
    feature5Text: "Eine eigene Galerie mit echten Arbeiten und Dienstleistungen.",
    feature6: "Einwilligungsverwaltung",
    feature6Text: "Cookie-Einstellungen zur Steuerung externer Inhalte.",
    process: "VON DER IDEE BIS ZUM LAUNCH",
    processText:
      "Das Projekt verbindet visuelles Design, Webentwicklung, praktische Funktionen und grundlegende technische SEO-Maßnahmen.",
    result: "DAS LIVE-PROJEKT",
    resultText:
      "Entdecken Sie die TTOM Innsbruck Website und erleben Sie das Projekt live.",
    visit: "TTOM INNSBRUCK BESUCHEN",
    contact: "SIE HABEN EIN PROJEKT?",
    contactText:
      "Wir entwickeln einen professionellen digitalen Auftritt für Ihr Unternehmen.",
    contactButton: "KONTAKT AUFNEHMEN",
    footer: "UNABHÄNGIGES DIGITALSTUDIO",
  },
  RO: {
    back: "ÎNAPOI ACASĂ",
    tag: "PROIECT PREZENTAT",
    title: "TTOM Innsbruck",
    subtitle: "Prezență digitală bilingvă pentru o afacere de transport din Austria.",
    overview: "PREZENTAREA PROIECTULUI",
    overviewTitle: "Un website construit pentru o afacere reală.",
    overviewText:
      "TTOM Innsbruck oferă servicii de transport, mutări și debarasări în Austria. Obiectivul a fost crearea unei prezențe online profesionale, care să prezinte clar serviciile și să faciliteze contactul cu clienții.",
    challenge: "PROVOCAREA",
    challengeText:
      "Prezentarea mai multor servicii de transport într-un mod clar și accesibil, pentru clienți vorbitori de germană și română.",
    solution: "SOLUȚIA NOASTRĂ",
    solutionText:
      "Am proiectat și dezvoltat un website bilingv, cu interfață responsive, secțiuni clare pentru servicii și opțiuni practice de contact.",
    features: "FUNCȚIONALITĂȚI PRINCIPALE",
    feature1: "Experiență bilingvă",
    feature1Text: "Suport pentru limbile germană și română.",
    feature2: "Design responsive",
    feature2Text: "Interfață adaptată pentru mobil, tabletă și desktop.",
    feature3: "Funcționalitate de contact",
    feature3Text: "Formular funcțional pentru solicitările clienților.",
    feature4: "Hartă și recenzii",
    feature4Text: "Google Maps și recenzii reale ale clienților.",
    feature5: "Galerie foto și video",
    feature5Text: "Galerie dedicată pentru prezentarea lucrărilor și serviciilor reale.",
    feature6: "Gestionarea consimțământului",
    feature6Text: "Preferințe pentru cookie-uri care controlează încărcarea conținutului extern.",
    process: "DE LA CONCEPT LA LANSARE",
    processText:
      "Proiectul îmbină designul vizual, dezvoltarea web, funcționalitățile practice și bazele tehnice esențiale pentru SEO.",
    result: "PROIECTUL ONLINE",
    resultText:
      "Descoperă website-ul TTOM Innsbruck și vezi proiectul în funcțiune.",
    visit: "VIZITEAZĂ TTOM INNSBRUCK",
    contact: "AI UN PROIECT ÎN MINTE?",
    contactText:
      "Hai să construim o prezență digitală profesională pentru afacerea ta.",
    contactButton: "ÎNCEPE O CONVERSAȚIE",
    footer: "STUDIO DIGITAL INDEPENDENT",
  },
  FR: {
    back: "RETOUR À L'ACCUEIL",
    tag: "PROJET À LA UNE",
    title: "TTOM Innsbruck",
    subtitle: "Une présence numérique bilingue pour une entreprise de transport en Autriche.",
    overview: "APERÇU DU PROJET",
    overviewTitle: "Un site web conçu pour une véritable entreprise.",
    overviewText:
      "TTOM Innsbruck propose des services de transport, de déménagement et de débarras en Autriche. L'objectif était de créer une présence en ligne professionnelle qui présente clairement les services et facilite le contact.",
    challenge: "LE DÉFI",
    challengeText:
      "Présenter plusieurs services de transport de manière claire et accessible, en allemand et en roumain.",
    solution: "NOTRE SOLUTION",
    solutionText:
      "Nous avons conçu et développé un site web bilingue avec une interface responsive, des sections de services claires et des options de contact pratiques.",
    features: "FONCTIONNALITÉS PRINCIPALES",
    feature1: "Expérience bilingue",
    feature1Text: "Prise en charge de l'allemand et du roumain.",
    feature2: "Design responsive",
    feature2Text: "Une interface adaptée aux mobiles, tablettes et ordinateurs.",
    feature3: "Fonctionnalité de contact",
    feature3Text: "Un formulaire de contact fonctionnel pour les demandes des clients.",
    feature4: "Cartes et avis",
    feature4Text: "Google Maps et de véritables avis clients.",
    feature5: "Galerie photo et vidéo",
    feature5Text: "Une galerie dédiée présentant des réalisations et services réels.",
    feature6: "Gestion du consentement",
    feature6Text: "Préférences de cookies contrôlant le chargement du contenu externe.",
    process: "DU CONCEPT AU LANCEMENT",
    processText:
      "Le projet associe design visuel, développement web, fonctionnalités pratiques et bases techniques essentielles du SEO.",
    result: "LE PROJET EN LIGNE",
    resultText:
      "Découvrez le site web TTOM Innsbruck et consultez le projet en ligne.",
    visit: "VISITER TTOM INNSBRUCK",
    contact: "VOUS AVEZ UN PROJET ?",
    contactText:
      "Créons une présence numérique professionnelle pour votre entreprise.",
    contactButton: "COMMENCER UNE CONVERSATION",
    footer: "STUDIO NUMÉRIQUE INDÉPENDANT",
  },
};

type Language = keyof typeof translations;

const features = [
  "feature1",
  "feature2",
  "feature3",
  "feature4",
  "feature5",
  "feature6",
] as const;

export default function TTOMCaseStudyPage() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = translations[language];

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-sm font-bold tracking-[0.2em]">
            ♛ MONARCH <span className="text-[#c5a46d]">DIGITAL</span>
          </Link>

          <div className="flex items-center gap-3">
            {(["EN", "DE", "RO", "FR"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`text-xs tracking-widest transition ${
                  language === lang
                    ? "text-[#c5a46d]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:pt-28">
        <Link
          href="/"
          className="text-xs tracking-[0.2em] text-white/60 transition hover:text-[#c5a46d]"
        >
          ← {t.back}
        </Link>

        <div className="mt-20 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.35em] text-[#c5a46d]">
            {t.tag}
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-8xl">
            {t.title}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-white/65 md:text-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-[#111] p-4 md:p-8">
          <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-xl">
            <Image
              src="/images/ttom-mobile-portfolio.png"
              alt="TTOM Innsbruck website project by MONARCH DIGITAL"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1100px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#101010]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
              01 / {t.overview}
            </p>
            <h2 className="mt-6 text-3xl font-semibold md:text-5xl">
              {t.overviewTitle}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/65">
            {t.overviewText}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
            02 / {t.challenge}
          </p>
          <p className="mt-6 text-2xl leading-relaxed text-white/75">
            {t.challengeText}
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
            03 / {t.solution}
          </p>
          <p className="mt-6 text-2xl leading-relaxed text-white/75">
            {t.solutionText}
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
            04 / {t.features}
          </p>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature}
                className="border-t border-[#c5a46d]/40 pt-6"
              >
                <span className="text-sm text-[#c5a46d]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  {t[feature]}
                </h3>
                <p className="mt-4 leading-relaxed text-white/60">
                  {t[`${feature}Text` as keyof typeof t]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
          05 / {t.process}
        </p>
        <p className="mt-8 max-w-3xl text-2xl leading-relaxed text-white/70">
          {t.processText}
        </p>
      </section>

      <section className="border-y border-white/10 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <p className="text-xs tracking-[0.3em] text-[#c5a46d]">
            06 / {t.result}
          </p>
          <h2 className="mt-8 text-3xl font-semibold md:text-5xl">
            TTOM Innsbruck
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            {t.resultText}
          </p>
          <a
            href="https://ttransport.at/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex border border-[#c5a46d] px-8 py-5 text-xs font-bold tracking-[0.2em] text-[#c5a46d] transition hover:bg-[#c5a46d] hover:text-black"
          >
            {t.visit} ↗
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="text-3xl font-semibold md:text-5xl">{t.contact}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
          {t.contactText}
        </p>
        <Link
          href="/#contact"
          className="mt-10 inline-flex border-b border-[#c5a46d] pb-3 text-xs font-bold tracking-[0.2em] text-[#c5a46d] transition hover:text-white"
        >
          {t.contactButton} ↗
        </Link>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="text-xs tracking-[0.25em] text-white/45">
          © 2026 MONARCH DIGITAL — {t.footer}
        </p>
      </footer>
    </main>
  );
}
