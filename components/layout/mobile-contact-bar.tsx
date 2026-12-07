import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contactPhones, whatsappLink } from "@/lib/contact-data";
import type { HomeCopy } from "@/lib/home-copy";

/** Na telefonie: stale widoczny WhatsApp i telefon u dołu ekranu. */
export function MobileContactBar({ copy }: { copy: HomeCopy["contactBar"] }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-black/10 bg-background/95 p-2.5 backdrop-blur md:hidden">
      <a
        href={whatsappLink(copy.waGreeting)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d8a4a] py-3 font-bold text-white"
      >
        <WhatsAppIcon className="size-5" />
        {copy.whatsapp}
      </a>
      <a
        href={contactPhones[0].href}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-forest py-3 font-bold text-white"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        {copy.call}
      </a>
    </div>
  );
}
