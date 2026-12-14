import React from "react";
import { useApp } from "@/context/AppContext";
import { SITE } from "@/data/site";
import ContactButtons from "@/components/ContactButtons";
import { ArrowRightIcon } from "@/components/Icons";

export default function Visit() {
  const { t } = useApp();
  return (
    <section id="visit" aria-labelledby="visit-heading" className="section-pad border-t border-border bg-card" data-testid="visit-section">
      <div className="container-rf">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow mb-4">{t.visit.eyebrow}</p>
            <h2 id="visit-heading" className="font-display text-[clamp(2.5rem,5vw,4rem)] uppercase leading-[1.02]">
              {t.visit.title}
            </h2>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.visit.addressLabel}</h3>
                <p className="mt-2 max-w-md text-base leading-relaxed">{SITE.address}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.visit.hoursLabel}</h3>
                <table className="mt-3 w-full max-w-md text-base">
                  <tbody>
                    {t.visit.hours.map((row) => (
                      <tr key={row.days} className="border-t border-border">
                        <td className="py-3 pr-4 font-medium">{row.days}</td>
                        <td className="py-3 text-right text-muted-foreground">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.visit.landmarksLabel}</h3>
                <p className="mt-2 max-w-md text-base text-muted-foreground">{t.visit.landmarks}</p>
              </div>
              <p className="max-w-md border-l-2 border-accent pl-4 text-sm text-muted-foreground" data-testid="visit-lift">
                {t.visit.liftNote}
              </p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="directions-link"
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-accent underline-offset-4 transition-colors duration-200 hover:underline"
              >
                {t.visit.directions}
                <ArrowRightIcon size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-10 lg:items-end" data-reveal data-delay="0.15">
            <div className="w-full max-w-md rounded-xl border border-border bg-background p-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.visit.contactLabel}</h3>
              <p className="mt-2 font-display text-2xl font-bold uppercase">Revive Fitness</p>
              <p className="mt-1 text-sm text-muted-foreground">{SITE.phoneDisplay}</p>
              <div className="mt-5">
                <ContactButtons kind="gym" />
              </div>
            </div>
            <div className="w-full max-w-md rounded-xl border border-border bg-background p-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.visit.mgmtLabel}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{SITE.mgmtPhoneDisplay}</p>
              <div className="mt-5">
                <ContactButtons kind="mgmt" size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
