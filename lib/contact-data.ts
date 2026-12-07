export const contactEmail = "kontakt@ebpartners.pl";

// Pierwszy numer (Benna) to kontakt dla klientów; na stronie pokazujemy tylko jego.
export const contactPhones = [
  {
    name: "Benna Hanyani",
    label: "Main contact",
    phone: "+48 503 324 049",
    href: "tel:+48503324049",
    whatsappHref: "https://wa.me/48503324049",
  },
  {
    name: "Ewelina Bojczuk",
    label: "Additional contact",
    phone: "+48 571 536 626",
    href: "tel:+48571536626",
    whatsappHref: "https://wa.me/48571536626",
  },
];

export const contactLocation = {
  label: "Location",
  name: "E&B PARTNERS SP. Z O.O.",
  href: "https://www.google.com/maps/search/?api=1&query=E%26B%20PARTNERS%20SP.%20Z%20O.O.",
  embedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3226.3734895785324!2d17.028806677048692!3d51.10081264032388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470fc323c5251521%3A0x8267e78dfd2b6f74!2sE%26B%20PARTNERS%20SP.%20Z%20O.O.!5e1!3m2!1spl!2spl!4v1792946223288!5m2!1spl!2spl",
};

export const socialLinks = [
  {
    label: "Facebook",
    href: "", // brak adresu, link się nie wyświetla
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eb._.partners/",
  },
];

/** Link do WhatsApp z gotowym początkiem wiadomości (domyślnie główny numer). */
export function whatsappLink(text: string, contactIndex = 0) {
  const base = contactPhones[contactIndex]?.whatsappHref ?? contactPhones[0].whatsappHref;
  return `${base}?text=${encodeURIComponent(text)}`;
}
