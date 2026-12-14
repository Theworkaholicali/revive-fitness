import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { GYM_IMAGES, SITE } from "@/data/site";
import ContactButtons from "@/components/ContactButtons";

export default function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();
  const explore = [
    { href: "#zones", label: t.nav.zones },
    { href: "#coaching", label: t.nav.coaching },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#pricing", label: t.nav.pricing },
  ];
  const legal = [
    { to: "/privacy", label: t.footer.privacy, id: "privacy" },
    { to: "/terms", label: t.footer.terms, id: "terms" },
    { to: "/cookies", label: t.footer.cookies, id: "cookies" },
  ];
  return (
    <footer className="border-t border-border bg-card" data-testid="site-footer">
      <div className="container-rf grid gap-12 py-16 pb-32 md:grid-cols-4 md:pb-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
              <img src={GYM_IMAGES.logo} alt="" width="36" height="36" className="h-9 w-9 object-contain" />
            </span>
            <span className="font-display text-xl font-bold uppercase">Revive Fitness</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{t.footer.tagline}</p>
          <div className="mt-5">
            <ContactButtons kind="gym" size="sm" />
          </div>
        </div>
        <nav aria-label={t.footer.explore}>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.footer.explore}</h2>
          <ul className="mt-4 space-y-3">
            {explore.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm transition-colors duration-200 hover:text-accent" data-testid={`footer-link-${link.href.slice(1)}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.legal}>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.footer.legal}</h2>
          <ul className="mt-4 space-y-3">
            {legal.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm transition-colors duration-200 hover:text-accent" data-testid={`footer-link-${link.id}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.footer.contact}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{SITE.address}</p>
          <a href={SITE.phoneTel} className="mt-3 inline-block text-sm font-semibold transition-colors duration-200 hover:text-accent" data-testid="footer-phone">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-rf py-6 pb-24 text-xs text-muted-foreground md:pb-6">{t.footer.copyright(year)}</div>
      </div>
    </footer>
  );
}
