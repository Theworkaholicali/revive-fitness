import React from "react";
import { useApp } from "@/context/AppContext";

export default function Facilities() {
  const { t } = useApp();
  return (
    <section aria-labelledby="facilities-heading" className="border-t border-border bg-card py-14" data-testid="facilities-section">
      <div className="container-rf">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <p className="eyebrow mb-3">{t.facilities.eyebrow}</p>
            <h2 id="facilities-heading" className="font-display text-[clamp(2rem,4vw,3rem)] uppercase leading-[1.02]">
              {t.facilities.title}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:max-w-2xl md:justify-end">
            {t.facilities.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
