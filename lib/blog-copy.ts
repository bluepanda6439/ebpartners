import type { Locale } from "@/lib/i18n";

export type BlogCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  featured: string;
  readPost: string;
  read: string;
  minRead: string;
  empty: string;
  readIn: string;
  notTranslated: string;
  disclaimer: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  sampleNote: string;
};

export const blogCopy: Record<Locale, BlogCopy> = {
  en: {
    eyebrow: "E&B Partners blog",
    title: "Changes at the offices and in procedures for foreign nationals and employers.",
    intro: "What has changed, who it affects and what to prepare. Short and with sources.",
    featured: "Post of the week",
    readPost: "Read the post",
    read: "Read",
    minRead: "min read",
    empty: "The first post is coming soon.",
    readIn: "Read in",
    notTranslated: "This post is not yet available in your language.",
    disclaimer: "This post is for information only and is not legal advice. Correct as of the publication date.",
    ctaTitle: "Does this change affect your case?",
    ctaBody: "Write to us. We will check which documents to prepare.",
    ctaButton: "Contact us",
    sampleNote: "Sample post prepared to preview the new website. To be checked and approved by the E&B Partners team before publication.",
  },
  pl: {
    eyebrow: "Blog E&B Partners",
    title: "Zmiany w urzędach i procedurach dla cudzoziemców i pracodawców.",
    intro: "Co się zmieniło, kogo to dotyczy i co przygotować. Krótko i ze źródłami.",
    featured: "Wpis tygodnia",
    readPost: "Czytaj wpis",
    read: "Czytaj",
    minRead: "min czytania",
    empty: "Pierwszy wpis już wkrótce.",
    readIn: "Czytaj w języku",
    notTranslated: "Ten wpis nie jest jeszcze dostępny w Twoim języku.",
    disclaimer: "Wpis ma charakter informacyjny i nie stanowi porady prawnej. Stan na dzień publikacji.",
    ctaTitle: "Ta zmiana dotyczy Twojej sprawy?",
    ctaBody: "Napisz do nas. Sprawdzimy, jakie dokumenty przygotować.",
    ctaButton: "Skontaktuj się",
    sampleNote: "Przykładowy wpis przygotowany do podglądu nowej strony. Przed publikacją do sprawdzenia i zatwierdzenia przez zespół E&B Partners.",
  },
  uk: {
    eyebrow: "Блог E&B Partners",
    title: "Зміни в установах і процедурах для іноземців та роботодавців.",
    intro: "Що змінилося, кого це стосується і що підготувати. Коротко та з джерелами.",
    featured: "Допис тижня",
    readPost: "Читати допис",
    read: "Читати",
    minRead: "хв читання",
    empty: "Перший допис незабаром.",
    readIn: "Читати мовою",
    notTranslated: "Цей допис ще недоступний вашою мовою.",
    disclaimer: "Допис має інформаційний характер і не є юридичною консультацією. Стан на дату публікації.",
    ctaTitle: "Ця зміна стосується вашої справи?",
    ctaBody: "Напишіть нам. Ми перевіримо, які документи підготувати.",
    ctaButton: "Зв'язатися",
    sampleNote: "Приклад допису для попереднього перегляду нового сайту. Перед публікацією його перевірить і затвердить команда E&B Partners.",
  },
  ru: {
    eyebrow: "Блог E&B Partners",
    title: "Изменения в учреждениях и процедурах для иностранцев и работодателей.",
    intro: "Что изменилось, кого это касается и что подготовить. Коротко и со ссылками на источники.",
    featured: "Запись недели",
    readPost: "Читать запись",
    read: "Читать",
    minRead: "мин чтения",
    empty: "Первая запись скоро появится.",
    readIn: "Читать на языке",
    notTranslated: "Эта запись пока недоступна на вашем языке.",
    disclaimer: "Запись носит информационный характер и не является юридической консультацией. Актуально на дату публикации.",
    ctaTitle: "Это изменение касается вашего дела?",
    ctaBody: "Напишите нам. Мы проверим, какие документы подготовить.",
    ctaButton: "Связаться",
    sampleNote: "Пример записи для предварительного просмотра нового сайта. Перед публикацией его проверит и утвердит команда E&B Partners.",
  },
  es: {
    eyebrow: "Blog de E&B Partners",
    title: "Cambios en las oficinas y en los trámites para extranjeros y empleadores.",
    intro: "Qué ha cambiado, a quién afecta y qué preparar. Breve y con fuentes.",
    featured: "Entrada de la semana",
    readPost: "Leer la entrada",
    read: "Leer",
    minRead: "min de lectura",
    empty: "La primera entrada llegará pronto.",
    readIn: "Leer en",
    notTranslated: "Esta entrada aún no está disponible en tu idioma.",
    disclaimer: "Esta entrada tiene carácter informativo y no constituye asesoramiento jurídico. Información vigente a la fecha de publicación.",
    ctaTitle: "¿Este cambio afecta a tu caso?",
    ctaBody: "Escríbenos. Comprobaremos qué documentos preparar.",
    ctaButton: "Contáctanos",
    sampleNote: "Entrada de ejemplo preparada para la vista previa del nuevo sitio. Antes de publicarse, el equipo de E&B Partners la revisará y aprobará.",
  },
  sn: {
    eyebrow: "Blog ye E&B Partners",
    title: "Shanduko mumahofisi nemaitiro evatorwa nevashandirwi.",
    intro: "Chii chachinja, chinobata ani uye chii chekugadzirira. Pfupi uye nezvinyorwa zvekwakabva ruzivo.",
    featured: "Nyaya yevhiki",
    readPost: "Verenga nyaya",
    read: "Verenga",
    minRead: "min kuverenga",
    empty: "Nyaya yekutanga ichauya munguva pfupi.",
    readIn: "Verenga nemutauro",
    notTranslated: "Nyaya iyi haisati yawanikwa mumutauro wako.",
    disclaimer: "Nyaya iyi ndeyekupa ruzivo chete, haisi zano repamutemo. Ruzivo rwakarurama pazuva rayakabudiswa.",
    ctaTitle: "Shanduko iyi inobata nyaya yako here?",
    ctaBody: "Tinyorere. Tichatarisa kuti magwaro api anofanira kugadzirirwa.",
    ctaButton: "Taura nesu",
    sampleNote: "Nyaya yemuenzaniso yakagadzirirwa kuona webhusaiti itsva. Isati yabudiswa, ichatariswa uye kubvumidzwa nechikwata cheE&B Partners.",
  },
  tr: {
    eyebrow: "E&B Partners blogu",
    title: "Yabancılar ve işverenler için resmi kurumlarda ve prosedürlerde değişiklikler.",
    intro: "Ne değişti, kimi etkiliyor ve neler hazırlanmalı. Kısa ve kaynaklarıyla.",
    featured: "Haftanın yazısı",
    readPost: "Yazıyı oku",
    read: "Oku",
    minRead: "dk okuma",
    empty: "İlk yazı yakında.",
    readIn: "Bu dilde oku",
    notTranslated: "Bu yazı henüz sizin dilinizde mevcut değil.",
    disclaimer: "Bu yazı yalnızca bilgilendirme amaçlıdır ve hukuki danışmanlık niteliği taşımaz. Yayın tarihindeki duruma göre hazırlanmıştır.",
    ctaTitle: "Bu değişiklik sizin başvurunuzu etkiliyor mu?",
    ctaBody: "Bize yazın. Hangi belgelerin hazırlanması gerektiğini kontrol edelim.",
    ctaButton: "Bize ulaşın",
    sampleNote: "Yeni web sitesinin önizlemesi için hazırlanmış örnek yazı. Yayından önce E&B Partners ekibi tarafından kontrol edilip onaylanacaktır.",
  },
};
