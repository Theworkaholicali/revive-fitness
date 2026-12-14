import React from "react";
import { useApp } from "@/context/AppContext";
import { SITE } from "@/data/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function Pricing() {
  const { t, openWhatsApp } = useApp();
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section-pad border-t border-border" data-testid="pricing-section">
      <div className="container-rf">
        <div className="mb-12 max-w-2xl" data-reveal>
          <p className="eyebrow mb-4">{t.pricing.eyebrow}</p>
          <h2 id="pricing-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.pricing.sub}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5" data-testid="pricing-grid">
          {t.pricing.plans.map((plan, i) => (
            <div
              key={plan.name}
              data-reveal
              data-delay={i * 0.06}
              data-testid={`plan-${plan.name.replace(/\s+/g, "-").toLowerCase()}`}
              className={`relative flex flex-col rounded-xl p-6 transition-transform duration-300 hover:-translate-y-1.5 ${
                plan.featured ? "glass border-2 !border-accent shadow-md" : "border border-border bg-card"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                  {t.pricing.bestValue}
                </span>
              )}
              <h3 className="font-display text-xl font-bold uppercase">{plan.name}</h3>
              <p className="mt-4 font-display text-4xl font-bold leading-none">
                <span className="align-top text-xl">₹</span>
                {plan.price}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{plan.unit}</p>
              <div className="mt-4 min-h-[3rem]">
                {plan.per && (
                  <>
                    <p className="text-sm font-semibold text-accent">{t.pricing.perMonth(plan.per)}</p>
                    <p className="text-sm text-muted-foreground">{t.pricing.saves(plan.save)}</p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => openWhatsApp("gym")}
                data-testid={`plan-cta-${plan.name.replace(/\s+/g, "-").toLowerCase()}`}
                className={`mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border hover:border-accent hover:text-accent"
                }`}
              >
                {t.pricing.planCta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-6 rounded-xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between" data-reveal>
          <div>
            <h3 className="font-display text-2xl font-bold uppercase">{t.pricing.ptTitle}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t.pricing.ptText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openWhatsApp("mgmt")}
              data-testid="pt-whatsapp-button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={16} />
              {t.pricing.ptWhatsapp}
            </button>
            <a
              href={SITE.phoneTel}
              data-testid="pt-call-button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <PhoneIcon size={16} />
              {t.pricing.ptCall}
            </a>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" data-testid="pricing-note">
          {t.pricing.note}
        </p>
      </div>
    </section>
  );
}
