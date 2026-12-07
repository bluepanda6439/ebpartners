import { EbLogo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contactEmail, contactPhones, socialLinks } from "@/lib/contact-data";
import type { HomeCopy } from "@/lib/home-copy";

export function SiteFooter({
  copy,
  waGreeting,
}: {
  copy: HomeCopy["footer"];
  waGreeting: string;
}) {
  const heading =
    "text-xs font-bold uppercase tracking-[0.16em] text-gold-soft";

  return (
    <footer className="bg-forest-deep pb-8 pt-14 text-sm text-white/72">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <EbLogo className="text-[14px]" markClassName="h-11 w-auto" />
          <p className="leading-6">{copy.tagline}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className={heading}>{copy.services}</p>
          {copy.serviceLinks.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className={heading}>{copy.blog}</p>
          {copy.blogLinks.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className={heading}>{copy.contact}</p>
          {contactPhones.slice(0, 1).map((contact) => (
            <span key={contact.phone} className="flex flex-wrap items-center gap-3">
              <a href={contact.href} className="hover:text-white">
                {contact.phone}
              </a>
              <a
                href={`${contact.whatsappHref}?text=${encodeURIComponent(waGreeting)}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp — ${contact.phone}`}
                className="inline-flex items-center gap-1.5 font-semibold text-gold-soft hover:text-white"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
            </span>
          ))}
          <a href={`mailto:${contactEmail}`} className="hover:text-white">
            {contactEmail}
          </a>
          {socialLinks
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-gold-soft hover:text-white"
              >
                {link.label === "Instagram" ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                ) : null}
                {link.label}
              </a>
            ))}
          <span>E&amp;B PARTNERS SP. Z O.O., Wrocław</span>
        </div>
      </Container>
      <Container className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs leading-5">
        <p className="text-white/60">{copy.scopeNote}</p>
        <p>© {new Date().getFullYear()} E&amp;B PARTNERS SP. Z O.O.</p>
      </Container>
    </footer>
  );
}
