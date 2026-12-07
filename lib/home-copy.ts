import type { Locale } from "@/lib/i18n";

export type ServiceItem = {
  title: string;
  description: string;
  /** Nowa usługa, wyróżniona plakietką. */
  isNew?: boolean;
};

export type HomeCopy = {
  nav: {
    services: string;
    business: string;
    blog: string;
    about: string;
    faq: string;
    cta: string;
    newPost: string;
    menu: string;
    closeMenu: string;
  };
  contactBar: {
    whatsapp: string;
    call: string;
    /** Początek wiadomości WhatsApp wysyłanej ze strony. */
    waGreeting: string;
    /** Początek wiadomości przy konkretnej usłudze; po nim jest nazwa usługi. */
    waAboutService: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    body: string;
    individualCta: string;
    businessCta: string;
    stats: Array<{ value: string; label: string }>;
    latestPost: string;
    readPost: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    newBadge: string;
    askCta: string;
    scopeNote: string;
    items: ServiceItem[];
  };
  business: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    items: ServiceItem[];
  };
  steps: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  blog: {
    eyebrow: string;
    title: string;
    all: string;
    read: string;
    minutes: string;
    postsLanguage: string;
  };
  form: {
    sending: string;
    sent: string;
    sendError: string;
    mailFallback: string;
    privacy: string;
  };
  faqSwitch: { individual: string; business: string };
  footer: {
    tagline: string;
    services: string;
    blog: string;
    contact: string;
    scopeNote: string;
    serviceLinks: string[];
    blogLinks: string[];
  };
};

const en: HomeCopy = {
  nav: {
    services: "Services",
    business: "For employers",
    blog: "Blog",
    about: "About us",
    faq: "FAQ",
    cta: "Contact us",
    newPost: "New post",
    menu: "Menu",
    closeMenu: "Close menu",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Call",
    waGreeting: "Hello, I'm writing from ebpartners.pl about: ",
    waAboutService: "Hello, I'm writing from ebpartners.pl. My case: ",
  },
  hero: {
    eyebrow: "Residence · Work · Paperwork in Poland",
    titleStart: "Paperwork in Poland, ",
    titleAccent: "in order",
    titleEnd: " from the very first document.",
    body: "We help foreign nationals and employers collect residence and employment documents, prepare applications and stay in touch with the office.",
    individualCta: "I am a foreign national",
    businessCta: "I am an employer",
    stats: [
      { value: "7", label: "languages" },
      { value: "Wrocław", label: "and all of Poland online" },
    ],
    latestPost: "Latest post",
    readPost: "Read the post",
  },
  services: {
    eyebrow: "For foreign nationals",
    title: "Full support, from application to decision.",
    intro: "Every case starts with a checklist. You always know what is ready, what is missing and what comes next.",
    newBadge: "New",
    askCta: "Ask about this",
    scopeNote: "We handle the administrative and organizational side of your case. We do not provide legal advice or legal representation.",
    items: [
      { title: "Temporary residence documents", description: "Work, studies, family reunification, business. We collect documents according to the office checklist." },
      { title: "Permanent residence and EU long-term resident documents", description: "We organize documents confirming your period of stay, income and insurance." },
      { title: "Online applications in the MOS system", description: "We help you set up an account, enter your data into the electronic application and attach scanned documents.", isNew: true },
      { title: "Responding to an office request", description: "We collect the missing attachments listed in the request, within the deadline set by the office." },
      { title: "Getting started in Poland", description: "PESEL, address registration, Trusted Profile, tax ID, bank account. Everything you need in the first weeks.", isNew: true },
      { title: "Polish citizenship documents", description: "Collecting documents for recognition as a Polish citizen, together with sworn translators.", isNew: true },
    ],
  },
  business: {
    eyebrow: "For employers",
    title: "Employing foreigners? We take over the paperwork.",
    body: "Ongoing cooperation, one point of contact and a deadline calendar that reminds you about expiring documents before they become a problem.",
    cta: "Ask about B2B cooperation",
    items: [
      { title: "Work permit and notification paperwork", description: "Documents for work permits, declarations and mandatory notifications to the labour office." },
      { title: "Document expiry calendar", description: "We track when your employees’ permits and residence cards expire and remind you in advance.", isNew: true },
      { title: "Onboarding employees from abroad", description: "From residence documents to PESEL and address registration. One contact for your HR team.", isNew: true },
      { title: "Ongoing administrative support", description: "A plan matched to the number of employees. Fixed schedule and a monthly report." },
    ],
  },
  steps: {
    eyebrow: "How we work",
    title: "Four steps, no guesswork.",
    items: [
      { title: "Conversation", description: "You describe your situation and the office deadline. We agree the scope of help and quote the price after the conversation." },
      { title: "Checklist", description: "You get a list of documents based on the office’s requirements." },
      { title: "Preparation", description: "We collect attachments and fill in applications ready for signature." },
      { title: "Contact with the office", description: "We keep track of appointments, requests and the status of your case." },
    ],
  },
  blog: {
    eyebrow: "Blog · news",
    title: "Changes at the offices, explained in plain language.",
    all: "All posts",
    read: "Read",
    minutes: "min read",
    postsLanguage: "Posts are in Polish",
  },
  form: {
    sending: "Sending…",
    sent: "Thank you, your message has been sent. We will reply by e-mail or phone.",
    sendError: "The message could not be sent. Please write to us on WhatsApp or by e-mail.",
    mailFallback: "Your e-mail app should open with a prepared message. If nothing happened, write to us on WhatsApp or at",
    privacy: "We use your details only to reply to your message.",
  },
  faqSwitch: { individual: "Foreign nationals", business: "Employers" },
  footer: {
    tagline: "Administrative support for foreign nationals and employers. Wrocław and all of Poland online.",
    services: "Services",
    blog: "Blog",
    contact: "Contact",
    scopeNote: "E&B Partners provides administrative and organizational support with documents and formalities. We do not provide legal advice or legal representation.",
    serviceLinks: ["Temporary and permanent residence documents", "Work permit paperwork", "MOS online applications", "Support for employers"],
    blogLinks: ["Changes at the offices", "Step-by-step guides", "For employers"],
  },
};

const pl: HomeCopy = {
  nav: {
    services: "Usługi",
    business: "Dla firm",
    blog: "Blog",
    about: "O nas",
    faq: "FAQ",
    cta: "Skontaktuj się",
    newPost: "Nowy wpis",
    menu: "Menu",
    closeMenu: "Zamknij menu",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Zadzwoń",
    waGreeting: "Dzień dobry, piszę ze strony ebpartners.pl w sprawie: ",
    waAboutService: "Dzień dobry, piszę ze strony ebpartners.pl. Moja sprawa: ",
  },
  hero: {
    eyebrow: "Pobyt · Praca · Formalności w Polsce",
    titleStart: "Formalności w Polsce, ",
    titleAccent: "uporządkowane",
    titleEnd: " od pierwszego dokumentu.",
    body: "Pomagamy cudzoziemcom i pracodawcom skompletować dokumenty pobytowe i związane z zatrudnieniem, przygotować wnioski i utrzymać kontakt z urzędem.",
    individualCta: "Jestem cudzoziemcem",
    businessCta: "Jestem pracodawcą",
    stats: [
      { value: "7", label: "języków obsługi" },
      { value: "Wrocław", label: "i cała Polska online" },
    ],
    latestPost: "Najnowszy wpis",
    readPost: "Przeczytaj wpis",
  },
  services: {
    eyebrow: "Dla cudzoziemców",
    title: "Pełen zakres pomocy, od wniosku do decyzji.",
    intro: "Każda sprawa zaczyna się od listy kontrolnej. Wiesz, co jest gotowe, czego brakuje i jaki jest następny krok.",
    newBadge: "Nowość",
    askCta: "Zapytaj o tę sprawę",
    scopeNote: "Zajmujemy się administracyjną i organizacyjną stroną Twojej sprawy. Nie udzielamy porad prawnych i nie reprezentujemy przed urzędem.",
    items: [
      { title: "Dokumenty do pobytu czasowego", description: "Praca, studia, łączenie z rodziną, działalność gospodarcza. Kompletujemy dokumenty według wykazu urzędu." },
      { title: "Dokumenty do pobytu stałego i rezydenta długoterminowego UE", description: "Porządkujemy dokumentację potwierdzającą okres pobytu, dochody i ubezpieczenie." },
      { title: "Wnioski online w systemie MOS", description: "Pomagamy założyć konto, wprowadzić Twoje dane do wniosku elektronicznego i dołączyć skany załączników.", isNew: true },
      { title: "Odpowiedź na wezwanie urzędu", description: "Kompletujemy brakujące załączniki wskazane w wezwaniu, w terminie podanym przez urząd." },
      { title: "Start w Polsce", description: "PESEL, meldunek, Profil Zaufany, NIP, konto w banku. Wszystko, czego potrzeba w pierwszych tygodniach.", isNew: true },
      { title: "Dokumenty do obywatelstwa polskiego", description: "Kompletowanie dokumentów do uznania za obywatela polskiego, we współpracy z tłumaczami przysięgłymi.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Dla pracodawców",
    title: "Zatrudniasz cudzoziemców? Przejmiemy papierologię.",
    body: "Stała współpraca, jeden opiekun i kalendarz terminów, który przypomina o wygasających dokumentach, zanim stanie się to problemem.",
    cta: "Zapytaj o współpracę B2B",
    items: [
      { title: "Dokumentacja zezwoleń na pracę i powiadomień", description: "Dokumentacja do zezwoleń, oświadczeń i obowiązkowych powiadomień urzędu pracy." },
      { title: "Kalendarz ważności dokumentów", description: "Pilnujemy terminów wygasania zezwoleń i kart pobytu Twoich pracowników. Przypominamy z wyprzedzeniem.", isNew: true },
      { title: "Onboarding pracownika z zagranicy", description: "Od dokumentów pobytowych po PESEL i meldunek. Jeden kontakt dla działu HR.", isNew: true },
      { title: "Stała obsługa administracyjna", description: "Zakres dopasowany do liczby pracowników. Stałe terminy i raport miesięczny." },
    ],
  },
  steps: {
    eyebrow: "Jak pracujemy",
    title: "Cztery kroki, zero zgadywania.",
    items: [
      { title: "Rozmowa", description: "Opisujesz sytuację i termin z urzędu. Ustalamy zakres pomocy, a wycenę podajemy po rozmowie." },
      { title: "Lista kontrolna", description: "Dostajesz listę dokumentów według wykazu urzędu." },
      { title: "Przygotowanie", description: "Kompletujemy załączniki i wypełniamy wnioski do podpisu." },
      { title: "Kontakt z urzędem", description: "Pilnujemy wizyt, wezwań i statusu sprawy." },
    ],
  },
  blog: {
    eyebrow: "Blog · aktualności",
    title: "Zmiany w urzędach, wyjaśnione po ludzku.",
    all: "Wszystkie wpisy",
    read: "Czytaj",
    minutes: "min czytania",
    postsLanguage: "Wpisy są po polsku",
  },
  form: {
    sending: "Wysyłanie…",
    sent: "Dziękujemy, wiadomość została wysłana. Odpowiemy mailowo lub telefonicznie.",
    sendError: "Nie udało się wysłać wiadomości. Napisz do nas na WhatsApp lub mailowo.",
    mailFallback: "Powinien otworzyć się program pocztowy z gotową wiadomością. Jeśli nic się nie stało, napisz na WhatsApp lub na adres",
    privacy: "Twoje dane wykorzystamy tylko do odpowiedzi na wiadomość.",
  },
  faqSwitch: { individual: "Cudzoziemcy", business: "Pracodawcy" },
  footer: {
    tagline: "Pomoc administracyjna dla cudzoziemców i pracodawców. Wrocław i cała Polska online.",
    services: "Usługi",
    blog: "Blog",
    contact: "Kontakt",
    scopeNote: "E&B Partners świadczy usługi administracyjne i organizacyjne w zakresie dokumentów i formalności. Nie świadczymy pomocy prawnej ani zastępstwa procesowego.",
    serviceLinks: ["Dokumenty do pobytu czasowego i stałego", "Dokumentacja zezwoleń na pracę", "Wnioski w systemie MOS", "Obsługa pracodawców"],
    blogLinks: ["Zmiany w urzędach", "Poradniki krok po kroku", "Dla firm"],
  },
};

const uk: HomeCopy = {
  nav: {
    services: "Послуги",
    business: "Для компаній",
    blog: "Блог",
    about: "Про нас",
    faq: "FAQ",
    cta: "Зв'язатися",
    newPost: "Новий допис",
    menu: "Меню",
    closeMenu: "Закрити меню",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Зателефонувати",
    waGreeting: "Добрий день, пишу з сайту ebpartners.pl щодо: ",
    waAboutService: "Добрий день, пишу з сайту ebpartners.pl. Моя справа: ",
  },
  hero: {
    eyebrow: "Перебування · Робота · Документи в Польщі",
    titleStart: "Формальності в Польщі ",
    titleAccent: "в порядку",
    titleEnd: " з першого документа.",
    body: "Допомагаємо іноземцям і роботодавцям зібрати документи щодо перебування та працевлаштування, підготувати заяви й підтримувати зв'язок з установою.",
    individualCta: "Я іноземець",
    businessCta: "Я роботодавець",
    stats: [
      { value: "7", label: "мов обслуговування" },
      { value: "Вроцлав", label: "і вся Польща онлайн" },
    ],
    latestPost: "Останній допис",
    readPost: "Читати допис",
  },
  services: {
    eyebrow: "Для іноземців",
    title: "Повна допомога: від заяви до рішення.",
    intro: "Кожна справа починається зі списку документів. Ви завжди знаєте, що готово, чого бракує і який наступний крок.",
    newBadge: "Новинка",
    askCta: "Запитати про цю справу",
    scopeNote: "Ми займаємося адміністративною та організаційною стороною вашої справи. Ми не надаємо юридичних консультацій і не представляємо вас перед установою.",
    items: [
      { title: "Документи на тимчасове перебування", description: "Робота, навчання, возз'єднання сім'ї, підприємницька діяльність. Збираємо документи за переліком установи." },
      { title: "Документи на постійне перебування та статус довгострокового резидента ЄС", description: "Упорядковуємо документи, що підтверджують період перебування, доходи та страхування." },
      { title: "Онлайн-заяви в системі MOS", description: "Допомагаємо створити обліковий запис, внести ваші дані до електронної заяви та додати скани документів.", isNew: true },
      { title: "Відповідь на вимогу установи", description: "Збираємо документи, яких бракує за вимогою, у строк, визначений установою." },
      { title: "Старт у Польщі", description: "PESEL, реєстрація місця проживання (мельдунек), Profil Zaufany, NIP, банківський рахунок. Усе, що потрібно в перші тижні.", isNew: true },
      { title: "Документи на польське громадянство", description: "Збір документів для визнання польським громадянином, у співпраці з присяжними перекладачами.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Для роботодавців",
    title: "Працевлаштовуєте іноземців? Ми візьмемо документи на себе.",
    body: "Постійна співпраця, одна контактна особа і календар строків, який нагадує про документи, що закінчуються, ще до того, як це стане проблемою.",
    cta: "Запитати про співпрацю B2B",
    items: [
      { title: "Документи для дозволів на роботу та повідомлень", description: "Документи для дозволів на роботу, заяв та обов'язкових повідомлень до відділу праці." },
      { title: "Календар строків дії документів", description: "Стежимо за строками дії дозволів і карт перебування ваших працівників та заздалегідь нагадуємо.", isNew: true },
      { title: "Адаптація працівника з-за кордону", description: "Від документів на перебування до PESEL і реєстрації місця проживання. Один контакт для відділу кадрів.", isNew: true },
      { title: "Постійне адміністративне обслуговування", description: "Обсяг відповідно до кількості працівників. Сталий графік і щомісячний звіт." },
    ],
  },
  steps: {
    eyebrow: "Як ми працюємо",
    title: "Чотири кроки без здогадок.",
    items: [
      { title: "Розмова", description: "Ви описуєте ситуацію та строк від установи. Ми погоджуємо обсяг допомоги, а вартість називаємо після розмови." },
      { title: "Список документів", description: "Ви отримуєте перелік документів відповідно до вимог установи." },
      { title: "Підготовка", description: "Збираємо додатки та заповнюємо заяви для підпису." },
      { title: "Зв'язок з установою", description: "Стежимо за візитами, вимогами та статусом справи." },
    ],
  },
  blog: {
    eyebrow: "Блог · новини",
    title: "Зміни в установах простими словами.",
    all: "Усі дописи",
    read: "Читати",
    minutes: "хв читання",
    postsLanguage: "Дописи польською мовою",
  },
  form: {
    sending: "Надсилання…",
    sent: "Дякуємо, повідомлення надіслано. Ми відповімо електронною поштою або телефоном.",
    sendError: "Не вдалося надіслати повідомлення. Напишіть нам у WhatsApp або електронною поштою.",
    mailFallback: "Має відкритися поштова програма з готовим повідомленням. Якщо нічого не сталося, напишіть у WhatsApp або на адресу",
    privacy: "Ваші дані використовуються лише для відповіді на повідомлення.",
  },
  faqSwitch: { individual: "Іноземці", business: "Роботодавці" },
  footer: {
    tagline: "Адміністративна допомога для іноземців і роботодавців. Вроцлав і вся Польща онлайн.",
    services: "Послуги",
    blog: "Блог",
    contact: "Контакти",
    scopeNote: "E&B Partners надає адміністративні та організаційні послуги щодо документів і формальностей. Ми не надаємо юридичної допомоги та не здійснюємо представництва.",
    serviceLinks: ["Документи на тимчасове та постійне перебування", "Документи для дозволів на роботу", "Онлайн-заяви в MOS", "Обслуговування роботодавців"],
    blogLinks: ["Зміни в установах", "Покрокові інструкції", "Для компаній"],
  },
};

const ru: HomeCopy = {
  nav: {
    services: "Услуги",
    business: "Для компаний",
    blog: "Блог",
    about: "О нас",
    faq: "FAQ",
    cta: "Связаться",
    newPost: "Новая запись",
    menu: "Меню",
    closeMenu: "Закрыть меню",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Позвонить",
    waGreeting: "Здравствуйте, пишу с сайта ebpartners.pl по вопросу: ",
    waAboutService: "Здравствуйте, пишу с сайта ebpartners.pl. Моё дело: ",
  },
  hero: {
    eyebrow: "Пребывание · Работа · Документы в Польше",
    titleStart: "Формальности в Польше ",
    titleAccent: "в порядке",
    titleEnd: " с первого документа.",
    body: "Помогаем иностранцам и работодателям собрать документы для пребывания и трудоустройства, подготовить заявления и поддерживать связь с учреждением.",
    individualCta: "Я иностранец",
    businessCta: "Я работодатель",
    stats: [
      { value: "7", label: "языков обслуживания" },
      { value: "Вроцлав", label: "и вся Польша онлайн" },
    ],
    latestPost: "Последняя запись",
    readPost: "Читать запись",
  },
  services: {
    eyebrow: "Для иностранцев",
    title: "Полная помощь: от заявления до решения.",
    intro: "Каждое дело начинается со списка документов. Вы всегда знаете, что готово, чего не хватает и какой следующий шаг.",
    newBadge: "Новинка",
    askCta: "Спросить об этом деле",
    scopeNote: "Мы занимаемся административной и организационной стороной вашего дела. Мы не даём юридических консультаций и не представляем вас в учреждении.",
    items: [
      { title: "Документы на временное пребывание", description: "Работа, учёба, воссоединение семьи, предпринимательская деятельность. Собираем документы по перечню учреждения." },
      { title: "Документы на постоянное пребывание и статус долгосрочного резидента ЕС", description: "Упорядочиваем документы, подтверждающие период пребывания, доходы и страхование." },
      { title: "Онлайн-заявления в системе MOS", description: "Помогаем создать учётную запись, внести ваши данные в электронное заявление и приложить сканы документов.", isNew: true },
      { title: "Ответ на требование учреждения", description: "Собираем недостающие документы, указанные в требовании, в срок, установленный учреждением." },
      { title: "Старт в Польше", description: "PESEL, прописка (мельдунек), Profil Zaufany, NIP, банковский счёт. Всё, что нужно в первые недели.", isNew: true },
      { title: "Документы на польское гражданство", description: "Сбор документов для признания польским гражданином, вместе с присяжными переводчиками.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Для работодателей",
    title: "Нанимаете иностранцев? Мы возьмём документы на себя.",
    body: "Постоянное сотрудничество, одно контактное лицо и календарь сроков, который напоминает об истекающих документах до того, как это станет проблемой.",
    cta: "Спросить о сотрудничестве B2B",
    items: [
      { title: "Документы для разрешений на работу и уведомлений", description: "Документы для разрешений на работу, заявлений и обязательных уведомлений в управление труда." },
      { title: "Календарь сроков действия документов", description: "Следим за сроками действия разрешений и карт пребывания ваших сотрудников и заранее напоминаем.", isNew: true },
      { title: "Адаптация сотрудника из-за рубежа", description: "От документов на пребывание до PESEL и прописки. Один контакт для отдела кадров.", isNew: true },
      { title: "Постоянное административное обслуживание", description: "Объём в зависимости от числа сотрудников. Постоянный график и ежемесячный отчёт." },
    ],
  },
  steps: {
    eyebrow: "Как мы работаем",
    title: "Четыре шага без догадок.",
    items: [
      { title: "Разговор", description: "Вы описываете ситуацию и срок от учреждения. Мы согласуем объём помощи, а стоимость называем после разговора." },
      { title: "Список документов", description: "Вы получаете перечень документов по требованиям учреждения." },
      { title: "Подготовка", description: "Собираем приложения и заполняем заявления для подписи." },
      { title: "Связь с учреждением", description: "Следим за визитами, требованиями и статусом дела." },
    ],
  },
  blog: {
    eyebrow: "Блог · новости",
    title: "Изменения в учреждениях простыми словами.",
    all: "Все записи",
    read: "Читать",
    minutes: "мин чтения",
    postsLanguage: "Записи на польском языке",
  },
  form: {
    sending: "Отправка…",
    sent: "Спасибо, сообщение отправлено. Мы ответим по электронной почте или по телефону.",
    sendError: "Не удалось отправить сообщение. Напишите нам в WhatsApp или по электронной почте.",
    mailFallback: "Должна открыться почтовая программа с готовым сообщением. Если ничего не произошло, напишите в WhatsApp или на адрес",
    privacy: "Ваши данные используются только для ответа на сообщение.",
  },
  faqSwitch: { individual: "Иностранцы", business: "Работодатели" },
  footer: {
    tagline: "Административная помощь иностранцам и работодателям. Вроцлав и вся Польша онлайн.",
    services: "Услуги",
    blog: "Блог",
    contact: "Контакты",
    scopeNote: "E&B Partners оказывает административные и организационные услуги в сфере документов и формальностей. Мы не оказываем юридической помощи и не осуществляем представительство.",
    serviceLinks: ["Документы на временное и постоянное пребывание", "Документы для разрешений на работу", "Онлайн-заявления в MOS", "Обслуживание работодателей"],
    blogLinks: ["Изменения в учреждениях", "Пошаговые инструкции", "Для компаний"],
  },
};

const es: HomeCopy = {
  nav: {
    services: "Servicios",
    business: "Para empresas",
    blog: "Blog",
    about: "Nosotros",
    faq: "FAQ",
    cta: "Contáctanos",
    newPost: "Nueva entrada",
    menu: "Menú",
    closeMenu: "Cerrar menú",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Llamar",
    waGreeting: "Hola, escribo desde ebpartners.pl sobre: ",
    waAboutService: "Hola, escribo desde ebpartners.pl. Mi caso: ",
  },
  hero: {
    eyebrow: "Residencia · Trabajo · Trámites en Polonia",
    titleStart: "Tus trámites en Polonia, ",
    titleAccent: "en orden",
    titleEnd: " desde el primer documento.",
    body: "Ayudamos a extranjeros y empleadores a reunir los documentos de residencia y empleo, preparar solicitudes y mantener el contacto con la oficina.",
    individualCta: "Soy extranjero",
    businessCta: "Soy empleador",
    stats: [
      { value: "7", label: "idiomas de atención" },
      { value: "Breslavia", label: "y toda Polonia online" },
    ],
    latestPost: "Última entrada",
    readPost: "Leer la entrada",
  },
  services: {
    eyebrow: "Para extranjeros",
    title: "Apoyo completo, de la solicitud a la decisión.",
    intro: "Cada caso empieza con una lista de documentos. Siempre sabes qué está listo, qué falta y cuál es el siguiente paso.",
    newBadge: "Nuevo",
    askCta: "Preguntar por este trámite",
    scopeNote: "Nos ocupamos de la parte administrativa y organizativa de tu caso. No ofrecemos asesoramiento jurídico ni representación.",
    items: [
      { title: "Documentos para la residencia temporal", description: "Trabajo, estudios, reagrupación familiar, actividad económica. Reunimos los documentos según la lista de la oficina." },
      { title: "Documentos para la residencia permanente y de residente de larga duración UE", description: "Organizamos los documentos que acreditan el periodo de estancia, los ingresos y el seguro." },
      { title: "Solicitudes online en el sistema MOS", description: "Te ayudamos a crear una cuenta, introducir tus datos en la solicitud electrónica y adjuntar los documentos escaneados.", isNew: true },
      { title: "Respuesta a un requerimiento de la oficina", description: "Reunimos los documentos que faltan según el requerimiento, dentro del plazo fijado por la oficina." },
      { title: "Primeros pasos en Polonia", description: "PESEL, empadronamiento, Perfil de Confianza, NIP, cuenta bancaria. Todo lo necesario en las primeras semanas.", isNew: true },
      { title: "Documentos para la ciudadanía polaca", description: "Reunimos los documentos para el reconocimiento como ciudadano polaco, junto con traductores jurados.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Para empleadores",
    title: "¿Contratas a extranjeros? Nos encargamos del papeleo.",
    body: "Colaboración continua, un único contacto y un calendario de plazos que te avisa de los documentos que caducan antes de que sea un problema.",
    cta: "Preguntar por la colaboración B2B",
    items: [
      { title: "Documentación de permisos de trabajo y notificaciones", description: "Documentos para permisos de trabajo, declaraciones y notificaciones obligatorias a la oficina de empleo." },
      { title: "Calendario de vencimiento de documentos", description: "Controlamos cuándo caducan los permisos y tarjetas de residencia de tus empleados y te avisamos con antelación.", isNew: true },
      { title: "Incorporación de empleados del extranjero", description: "Desde los documentos de residencia hasta el PESEL y el empadronamiento. Un solo contacto para tu equipo de RR. HH.", isNew: true },
      { title: "Apoyo administrativo continuo", description: "Alcance según el número de empleados. Calendario fijo e informe mensual." },
    ],
  },
  steps: {
    eyebrow: "Cómo trabajamos",
    title: "Cuatro pasos, sin adivinar.",
    items: [
      { title: "Conversación", description: "Nos cuentas tu situación y el plazo de la oficina. Acordamos el alcance de la ayuda y te damos el presupuesto tras la conversación." },
      { title: "Lista de documentos", description: "Recibes la lista de documentos según los requisitos de la oficina." },
      { title: "Preparación", description: "Reunimos los anexos y rellenamos las solicitudes listas para firmar." },
      { title: "Contacto con la oficina", description: "Seguimos las citas, los requerimientos y el estado de tu caso." },
    ],
  },
  blog: {
    eyebrow: "Blog · novedades",
    title: "Cambios en las oficinas, explicados de forma sencilla.",
    all: "Todas las entradas",
    read: "Leer",
    minutes: "min de lectura",
    postsLanguage: "Las entradas están en polaco",
  },
  form: {
    sending: "Enviando…",
    sent: "Gracias, tu mensaje se ha enviado. Te responderemos por correo o por teléfono.",
    sendError: "No se pudo enviar el mensaje. Escríbenos por WhatsApp o por correo.",
    mailFallback: "Debería abrirse tu programa de correo con un mensaje preparado. Si no pasó nada, escríbenos por WhatsApp o a",
    privacy: "Usamos tus datos solo para responder a tu mensaje.",
  },
  faqSwitch: { individual: "Extranjeros", business: "Empleadores" },
  footer: {
    tagline: "Apoyo administrativo para extranjeros y empleadores. Breslavia y toda Polonia online.",
    services: "Servicios",
    blog: "Blog",
    contact: "Contacto",
    scopeNote: "E&B Partners presta servicios administrativos y organizativos relacionados con documentos y trámites. No ofrecemos asesoramiento jurídico ni representación legal.",
    serviceLinks: ["Documentos de residencia temporal y permanente", "Documentación de permisos de trabajo", "Solicitudes online en MOS", "Apoyo a empleadores"],
    blogLinks: ["Cambios en las oficinas", "Guías paso a paso", "Para empresas"],
  },
};

const sn: HomeCopy = {
  nav: {
    services: "Masevhisi",
    business: "Kune vashandirwi",
    blog: "Blog",
    about: "Nezvedu",
    faq: "FAQ",
    cta: "Taura nesu",
    newPost: "Nyaya itsva",
    menu: "Menyu",
    closeMenu: "Vhara menyu",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Fona",
    waGreeting: "Mhoro, ndiri kunyora kubva paebpartners.pl pamusoro pe: ",
    waAboutService: "Mhoro, ndiri kunyora kubva paebpartners.pl. Nyaya yangu: ",
  },
  hero: {
    eyebrow: "Kugara · Basa · Magwaro muPoland",
    titleStart: "Magwaro ako muPoland, ",
    titleAccent: "akarongeka",
    titleEnd: " kubva pagwaro rekutanga.",
    body: "Tinobatsira vatorwa nevashandirwi kuunganidza magwaro ekugara nebasa, kugadzirira zvikumbiro uye kuramba vachitaura nehofisi.",
    individualCta: "Ndiri mutorwa",
    businessCta: "Ndiri mushandirwi",
    stats: [
      { value: "7", label: "mitauro yatinoshandisa" },
      { value: "Wrocław", label: "uye Poland yose online" },
    ],
    latestPost: "Nyaya itsva",
    readPost: "Verenga nyaya",
  },
  services: {
    eyebrow: "Kune vatorwa",
    title: "Rubatsiro rwakazara, kubva pachikumbiro kusvika pasarudzo.",
    intro: "Nyaya imwe neimwe inotanga nerondedzero yemagwaro. Unogara uchiziva zvakagadzirira, zvisipo uye danho rinotevera.",
    newBadge: "Zvitsva",
    askCta: "Bvunza nezve nyaya iyi",
    scopeNote: "Tinobata rutivi rwekutonga nekuronga kwenyaya yako. Hatipe mazano emutemo uye hatikumiriri pamberi pehofisi.",
    items: [
      { title: "Magwaro ekugara kwenguva pfupi", description: "Basa, kudzidza, kubatana nemhuri, bhizinesi. Tinounganidza magwaro zvichienderana nerondedzero yehofisi." },
      { title: "Magwaro ekugara zvachose uye mugari wenguva refu weEU", description: "Tinoronga magwaro anoratidza nguva yawagara, mari yaunowana uye inishuwarenzi." },
      { title: "Zvikumbiro zvepaIndaneti muhurongwa hweMOS", description: "Tinokubatsira kuvhura akaundi, kuisa ruzivo rwako muchikumbiro chemagetsi uye kubatanidza magwaro akaskaniwa.", isNew: true },
      { title: "Kupindura tsamba yehofisi", description: "Tinounganidza magwaro asipo akanyorwa mutsamba, mukati menguva yakatarwa nehofisi." },
      { title: "Kutanga muPoland", description: "PESEL, kunyoresa kwaunogara, Trusted Profile, NIP, akaundi yebhangi. Zvese zvaunoda mumavhiki ekutanga.", isNew: true },
      { title: "Magwaro ekuva mugari wePoland", description: "Kuunganidza magwaro ekucherechedzwa sechizvarwa chePoland, tichishanda nevashanduri vemitauro vakapika.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Kune vashandirwi",
    title: "Unoshandisa vatorwa? Isu tinobata magwaro.",
    body: "Kushanda pamwe nguva dzose, munhu mumwe wekutaura naye uye karenda yemazuva inokuyeuchidza nezvemagwaro ari kupera asati ava dambudziko.",
    cta: "Bvunza nezvekushanda pamwe B2B",
    items: [
      { title: "Magwaro emvumo dzebasa nezviziviso", description: "Magwaro emvumo dzebasa, zvirevo uye zviziviso zvinodiwa kuhofisi yebasa." },
      { title: "Karenda yekupera kwemagwaro", description: "Tinotarisa kuti mvumo nemakadhi ekugara evashandi vako zvinopera rini uye tinokuyeuchidza nguva ichiripo.", isNew: true },
      { title: "Kugamuchira mushandi anobva kunze kwenyika", description: "Kubva pamagwaro ekugara kusvika kuPESEL nekunyoresa kwaanogara. Munhu mumwe wekutaura naye weHR.", isNew: true },
      { title: "Rubatsiro rwekutonga rwenguva dzose", description: "Zvichienderana nehuwandu hwevashandi. Hurongwa hwakatarwa uye mushumo wemwedzi." },
    ],
  },
  steps: {
    eyebrow: "Mashandiro atinoita",
    title: "Matanho mana, pasina kufungidzira.",
    items: [
      { title: "Hurukuro", description: "Unotsanangura mamiriro ako nezuva rakatarwa nehofisi. Tinobvumirana pamabatsiro, uye mutengo tinokuudza pashure pehurukuro." },
      { title: "Rondedzero yemagwaro", description: "Unowana rondedzero yemagwaro zvichienderana nezvinodiwa nehofisi." },
      { title: "Kugadzirira", description: "Tinounganidza magwaro tozadza zvikumbiro zvakagadzirira kusainwa." },
      { title: "Kutaura nehofisi", description: "Tinotarisa mazuva ekushanya, tsamba nemamiriro enyaya yako." },
    ],
  },
  blog: {
    eyebrow: "Blog · nhau",
    title: "Shanduko mumahofisi, dzakatsanangurwa zviri nyore.",
    all: "Nyaya dzose",
    read: "Verenga",
    minutes: "min yekuverenga",
    postsLanguage: "Nyaya dziri muchiPolish",
  },
  form: {
    sending: "Kutumira…",
    sent: "Tatenda, meseji yako yatumirwa. Tichapindura ne-email kana nefoni.",
    sendError: "Meseji haina kutumirwa. Tinyorere paWhatsApp kana ne-email.",
    mailFallback: "Purogiramu yako ye-email inofanira kuvhurika nemeseji yakagadzirwa. Kana pasina chakaitika, tinyorere paWhatsApp kana ku",
    privacy: "Tinoshandisa ruzivo rwako kungopindura meseji yako chete.",
  },
  faqSwitch: { individual: "Vatorwa", business: "Vashandirwi" },
  footer: {
    tagline: "Rubatsiro rwekutonga kune vatorwa nevashandirwi. Wrocław uye Poland yose online.",
    services: "Masevhisi",
    blog: "Blog",
    contact: "Kutaura nesu",
    scopeNote: "E&B Partners inopa masevhisi ekutonga nekuronga magwaro nezvinodiwa nemahofisi. Hatipe rubatsiro rwemutemo kana kumiririra vanhu.",
    serviceLinks: ["Magwaro ekugara kwenguva pfupi nezvachose", "Magwaro emvumo dzebasa", "Zvikumbiro zveMOS online", "Rubatsiro kune vashandirwi"],
    blogLinks: ["Shanduko mumahofisi", "Nhungamiro nhanho nenhanho", "Kune makambani"],
  },
};

const tr: HomeCopy = {
  nav: {
    services: "Hizmetler",
    business: "İşverenler için",
    blog: "Blog",
    about: "Hakkımızda",
    faq: "SSS",
    cta: "Bize ulaşın",
    newPost: "Yeni yazı",
    menu: "Menü",
    closeMenu: "Menüyü kapat",
  },
  contactBar: {
    whatsapp: "WhatsApp",
    call: "Ara",
    waGreeting: "Merhaba, ebpartners.pl sitesinden şu konuda yazıyorum: ",
    waAboutService: "Merhaba, ebpartners.pl sitesinden yazıyorum. Konum: ",
  },
  hero: {
    eyebrow: "Oturum · Çalışma · Polonya'da evrak işleri",
    titleStart: "Polonya'daki evrak işleriniz ",
    titleAccent: "düzenli",
    titleEnd: ", ilk belgeden itibaren.",
    body: "Yabancılara ve işverenlere oturum ve çalışma belgelerini toplamada, başvuruları hazırlamada ve kurumla iletişimi sürdürmede yardımcı oluyoruz.",
    individualCta: "Yabancıyım",
    businessCta: "İşvereneyim",
    stats: [
      { value: "7", label: "hizmet dili" },
      { value: "Wrocław", label: "ve tüm Polonya'da online" },
    ],
    latestPost: "Son yazı",
    readPost: "Yazıyı oku",
  },
  services: {
    eyebrow: "Yabancılar için",
    title: "Başvurudan karara kadar tam destek.",
    intro: "Her dosya bir belge listesiyle başlar. Neyin hazır olduğunu, neyin eksik olduğunu ve sonraki adımı her zaman bilirsiniz.",
    newBadge: "Yeni",
    askCta: "Bu konuyu sor",
    scopeNote: "Dosyanızın idari ve organizasyonel tarafıyla ilgileniyoruz. Hukuki danışmanlık veya temsil hizmeti vermiyoruz.",
    items: [
      { title: "Geçici oturum belgeleri", description: "Çalışma, eğitim, aile birleşimi, ticari faaliyet. Belgeleri kurumun listesine göre topluyoruz." },
      { title: "Daimi oturum ve AB uzun süreli ikamet belgeleri", description: "Kalış süresini, geliri ve sigortayı gösteren belgeleri düzenliyoruz." },
      { title: "MOS sisteminde online başvurular", description: "Hesap açmanıza, bilgilerinizi elektronik başvuruya girmenize ve taranmış belgeleri eklemenize yardımcı oluyoruz.", isNew: true },
      { title: "Kurumun eksik belge yazısına yanıt", description: "Yazıda belirtilen eksik belgeleri, kurumun verdiği süre içinde topluyoruz." },
      { title: "Polonya'da ilk adımlar", description: "PESEL, adres kaydı, Profil Zaufany, NIP, banka hesabı. İlk haftalarda gereken her şey.", isNew: true },
      { title: "Polonya vatandaşlığı belgeleri", description: "Polonya vatandaşı olarak tanınma için belgelerin toplanması, yeminli tercümanlarla birlikte.", isNew: true },
    ],
  },
  business: {
    eyebrow: "İşverenler için",
    title: "Yabancı çalışan mı istihdam ediyorsunuz? Evrak işlerini biz üstlenelim.",
    body: "Sürekli iş birliği, tek iletişim kişisi ve süresi dolan belgeleri sorun olmadan önce hatırlatan bir takvim.",
    cta: "B2B iş birliğini sor",
    items: [
      { title: "Çalışma izni ve bildirim evrakları", description: "Çalışma izinleri, beyanlar ve iş kurumuna zorunlu bildirimler için belgeler." },
      { title: "Belge geçerlilik takvimi", description: "Çalışanlarınızın izinlerinin ve oturum kartlarının bitiş tarihlerini takip eder, önceden hatırlatırız.", isNew: true },
      { title: "Yurt dışından gelen çalışanın uyumu", description: "Oturum belgelerinden PESEL ve adres kaydına kadar. İK ekibiniz için tek iletişim noktası.", isNew: true },
      { title: "Sürekli idari destek", description: "Çalışan sayısına göre kapsam. Sabit takvim ve aylık rapor." },
    ],
  },
  steps: {
    eyebrow: "Nasıl çalışıyoruz",
    title: "Dört adım, tahmin yok.",
    items: [
      { title: "Görüşme", description: "Durumunuzu ve kurumun verdiği süreyi anlatırsınız. Yardımın kapsamını belirler, ücreti görüşmeden sonra bildiririz." },
      { title: "Belge listesi", description: "Kurumun şartlarına göre belge listesini alırsınız." },
      { title: "Hazırlık", description: "Ekleri toplar, başvuruları imzaya hazır şekilde doldururuz." },
      { title: "Kurumla iletişim", description: "Randevuları, yazıları ve dosyanızın durumunu takip ederiz." },
    ],
  },
  blog: {
    eyebrow: "Blog · haberler",
    title: "Kurumlardaki değişiklikler, sade bir dille.",
    all: "Tüm yazılar",
    read: "Oku",
    minutes: "dk okuma",
    postsLanguage: "Yazılar Lehçedir",
  },
  form: {
    sending: "Gönderiliyor…",
    sent: "Teşekkürler, mesajınız gönderildi. E-posta veya telefonla yanıt vereceğiz.",
    sendError: "Mesaj gönderilemedi. Bize WhatsApp veya e-posta ile yazın.",
    mailFallback: "E-posta uygulamanız hazır bir mesajla açılmalı. Hiçbir şey olmadıysa WhatsApp'tan veya şu adrese yazın:",
    privacy: "Bilgilerinizi yalnızca mesajınıza yanıt vermek için kullanırız.",
  },
  faqSwitch: { individual: "Yabancılar", business: "İşverenler" },
  footer: {
    tagline: "Yabancılar ve işverenler için idari destek. Wrocław ve tüm Polonya'da online.",
    services: "Hizmetler",
    blog: "Blog",
    contact: "İletişim",
    scopeNote: "E&B Partners belgeler ve resmi işlemler konusunda idari ve organizasyonel hizmet verir. Hukuki yardım veya temsil hizmeti vermiyoruz.",
    serviceLinks: ["Geçici ve daimi oturum belgeleri", "Çalışma izni evrakları", "MOS online başvuruları", "İşverenlere destek"],
    blogLinks: ["Kurumlardaki değişiklikler", "Adım adım rehberler", "İşverenler için"],
  },
};

const homeCopy: Record<Locale, HomeCopy> = { en, pl, uk, ru, es, sn, tr };

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale] ?? en;
}
