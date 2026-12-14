import React from "react";
import { useApp } from "@/context/AppContext";
import { SITE } from "@/data/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function FloatingDock() {
  const { t, openWhatsApp, openInstagram } = useApp();
  return (
    <nav
      aria-label={t.visit.contactLabel}
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 md:hidden"
      data-testid="floating-dock"
    >
      <div className="glass flex items-center gap-2 rounded-full p-2 shadow-md">
        <button
          type="button"
          onClick={() => openWhatsApp("gym")}
          aria-label={t.visit.whatsappLabel}
          data-testid="dock-whatsapp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <WhatsAppIcon size={20} />
        </button>
        <a
          href={SITE.phoneTel}
          aria-label={t.visit.callLabel}
          data-testid="dock-call"
          className="flex h-12 w-12 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:text-accent"
        >
          <PhoneIcon size={20} />
        </a>
        <button
          type="button"
          onClick={() => openInstagram("gym")}
          aria-label={t.visit.instagramLabel}
          data-testid="dock-instagram"
          className="flex h-12 w-12 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:text-accent"
        >
          <InstagramIcon size={20} />
        </button>
      </div>
    </nav>
  );
}
