import React from "react";
import { useApp } from "@/context/AppContext";
import { SITE } from "@/data/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function ContactButtons({ kind = "gym", size = "md" }) {
  const { t, openWhatsApp, openInstagram } = useApp();
  const labels =
    kind === "mgmt"
      ? {
          whatsapp: t.visit.mgmtWhatsappLabel,
          call: t.visit.mgmtCallLabel,
          instagram: t.visit.mgmtInstagramLabel,
          tel: SITE.mgmtPhoneTel,
        }
      : {
          whatsapp: t.visit.whatsappLabel,
          call: t.visit.callLabel,
          instagram: t.visit.instagramLabel,
          tel: SITE.phoneTel,
        };

  const dims = size === "sm" ? "h-11 w-11" : "h-12 w-12";
  const iconSize = size === "sm" ? 18 : 20;
  const cls = `glass inline-flex ${dims} items-center justify-center rounded-full text-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent`;

  return (
    <div className="flex items-center gap-3" data-testid={`contact-buttons-${kind}`}>
      <button type="button" onClick={() => openWhatsApp(kind)} className={cls} aria-label={labels.whatsapp} data-testid={`whatsapp-button-${kind}`}>
        <WhatsAppIcon size={iconSize} />
      </button>
      <a href={labels.tel} className={cls} aria-label={labels.call} data-testid={`call-button-${kind}`}>
        <PhoneIcon size={iconSize} />
      </a>
      <button type="button" onClick={() => openInstagram(kind)} className={cls} aria-label={labels.instagram} data-testid={`instagram-button-${kind}`}>
        <InstagramIcon size={iconSize} />
      </button>
    </div>
  );
}
