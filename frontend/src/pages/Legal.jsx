import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { SITE } from "@/data/site";

const NOTE = {
  en: "This page is written in English and is the authoritative version.",
  hi: "यह पेज अंग्रेज़ी में है और यही आधिकारिक संस्करण है।",
  mr: "हे पान इंग्रजीत आहे आणि हेच अधिकृत आवृत्ती आहे.",
};

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 22 November 2026",
    body: [
      { h: "What this site collects", p: "This website is a static, informational page. It has no forms, no accounts, no analytics, no advertising or tracking pixels and no third-party embeds. It collects no personal data itself." },
      { h: "External services", p: "Tapping the WhatsApp, Call or Instagram buttons hands you over to those services. Your interaction with them is covered by their own privacy policies, not this one." },
      { h: "Contacting the business", p: `You can reach ${SITE.name} by phone or WhatsApp on ${SITE.phoneDisplay}. This site does not list or use an email address.` },
      { h: "Law", p: "This site handles personal data in line with India's Digital Personal Data Protection Act, 2023, which in practice means it collects none." },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    updated: "Last updated: 25 November 2026",
    body: [
      { h: "Informational website", p: "This website provides information about Revive Fitness only. Prices, hours and services shown here may change and are always confirmed directly with the gym before you pay." },
      { h: "Health and safety", p: "Consult a doctor before starting any exercise programme. Use equipment responsibly and follow the instructions of the gym staff at all times." },
      { h: "Third-party names", p: "Jerai Being Strong, FITPASS, Nexus Seawoods and D-Mart are names of the businesses they belong to. They are named here only to describe the gym and its location." },
      { h: "No warranty", p: "The content of this website is provided as is, without any warranty of accuracy or completeness." },
      { h: "Governing law", p: "These terms are governed by the laws of India. Any dispute falls under the courts of Navi Mumbai, Maharashtra." },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "Last updated: 22 November 2026",
    body: [
      { h: "No cookies", p: "This website sets no cookies of any kind." },
      { h: "Stored preferences", p: "The site stores exactly two preferences, your theme and your language, in your browser's localStorage. This is only so the site works the way you left it. Nothing is sent anywhere." },
      { h: "No consent banner", p: "Because no cookies are set and nothing is tracked, no cookie consent banner is needed, so there is none. If analytics or any third-party embed is ever added, a consent mechanism would become necessary." },
    ],
  },
};

export default function Legal({ page }) {
  const { t, lang } = useApp();
  const doc = CONTENT[page];
  return (
    <main id="main" className="min-h-screen pt-32" data-testid={`legal-${page}`}>
      <div className="container-rf max-w-3xl pb-24">
        <Link to="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent underline-offset-4 hover:underline" data-testid="legal-back-link">
          {`< ${t.footer.copyright(new Date().getFullYear()).replace(/^© \d+ |\. .*$/g, "")}`}
        </Link>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4rem)] font-bold uppercase leading-[1.02]">{doc.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{doc.updated}</p>
        {lang !== "en" && <p className="mt-3 border-l-2 border-accent pl-4 text-sm text-muted-foreground">{NOTE[lang]}</p>}
        <div className="mt-10 space-y-10">
          {doc.body.map((section) => (
            <section key={section.h}>
              <h2 className="font-display text-2xl font-bold uppercase">{section.h}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{section.p}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
