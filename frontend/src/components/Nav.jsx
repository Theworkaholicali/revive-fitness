import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { GYM_IMAGES, LANGS } from "@/data/site";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from "@/components/Icons";

function NavLinks({ onNavigate }) {
  const { t } = useApp();
  const links = [
    { href: "#zones", label: t.nav.zones },
    { href: "#coaching", label: t.nav.coaching },
    { href: "#team", label: t.nav.team },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#visit", label: t.nav.visit },
    { href: "#pricing", label: t.nav.pricing },
  ];
  return (
    <>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          data-testid={`nav-link-${link.href.slice(1)}`}
          className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          {link.label}
        </a>
      ))}
    </>
  );
}

export default function Nav() {
  const { t, lang, setLang, theme, toggleTheme, openWhatsApp } = useApp();
  const [open, setOpen] = useState(false);
  const themeLabel = theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label={t.nav.language} className="glass mx-3 mt-3 rounded-xl sm:mx-6" data-testid="main-nav">
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#top" className="group flex min-h-[44px] items-center gap-3" aria-label={t.nav.logoLabel} data-testid="nav-logo">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm">
              <img src={GYM_IMAGES.logo} alt="" width="36" height="36" className="h-9 w-9 object-contain" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 group-hover:animate-logo-sweep" />
            </span>
            <span className="font-display text-xl font-bold uppercase tracking-wide text-foreground">Revive Fitness</span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            <NavLinks />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-border" role="group" aria-label={t.nav.language} data-testid="lang-toggle">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  aria-pressed={lang === l.code}
                  aria-label={l.label}
                  data-testid={`lang-${l.code}`}
                  className={`min-h-[44px] rounded-full px-3 text-xs font-semibold transition-colors duration-200 ${
                    lang === l.code ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.short}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={theme === "dark"}
              data-testid="theme-toggle"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-accent"
            >
              {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => openWhatsApp("gym")}
              data-testid="nav-join-button"
              className="hidden min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
            >
              <WhatsAppIcon size={16} />
              {t.nav.join}
            </button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? t.nav.close : t.nav.menu}
              data-testid="nav-menu-button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="flex flex-col gap-4 border-t border-border px-6 py-6 lg:hidden" data-testid="nav-mobile-menu">
            <NavLinks onNavigate={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openWhatsApp("gym");
              }}
              data-testid="nav-mobile-join-button"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              <WhatsAppIcon size={16} />
              {t.nav.join}
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
