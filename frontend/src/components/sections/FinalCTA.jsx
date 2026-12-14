import React from "react";
import { useApp } from "@/context/AppContext";
import { WhatsAppIcon } from "@/components/Icons";

export default function FinalCTA() {
  const { t, openWhatsApp } = useApp();
  return (
    <section aria-labelledby="cta-heading" className="bg-accent" data-testid="final-cta">
      <div className="container-rf section-pad">
        <div className="max-w-3xl" data-reveal>
          <h2 id="cta-heading" className="font-display text-[clamp(3rem,7vw,5.5rem)] font-bold uppercase leading-[0.98] text-white">
            {t.cta.title}
          </h2>
          <p className="mt-6 max-w-xl text-base text-white/90 sm:text-lg">{t.cta.text}</p>
          <button
            type="button"
            onClick={() => openWhatsApp("gym")}
            data-testid="final-cta-button"
            className="mt-9 inline-flex min-h-[52px] items-center gap-3 rounded-full bg-background px-7 text-sm font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5"
          >
            <WhatsAppIcon size={18} />
            {t.cta.button}
          </button>
        </div>
      </div>
    </section>
  );
}
