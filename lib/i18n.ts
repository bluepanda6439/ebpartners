import { faqGroups, processGroups, serviceGroups, type AudienceKey, } from "@/lib/site-data";
export type Locale = "en" | "pl" | "uk" | "ru" | "es" | "sn" | "tr";
export const defaultLocale: Locale = "en";
export const languageOptions: Array<{
    code: Locale;
    label: string;
    shortLabel: string;
    flag: string;
}> = [
    { code: "en", label: "English", shortLabel: "EN", flag: "🇬🇧" },
    { code: "pl", label: "Polski", shortLabel: "PL", flag: "🇵🇱" },
    { code: "uk", label: "Українська", shortLabel: "UA", flag: "🇺🇦" },
    { code: "ru", label: "Русский", shortLabel: "RU", flag: "🇷🇺" },
    { code: "es", label: "Español", shortLabel: "ES", flag: "🇪🇸" },
    { code: "sn", label: "Shona", shortLabel: "SH", flag: "🇿🇼" },
    { code: "tr", label: "Türkçe", shortLabel: "TR", flag: "🇹🇷" },
];
export type SiteCopy = {
    header: {
        individual: string;
        individualShort: string;
        business: string;
        businessShort: string;
        about: string;
        contact: string;
        faq: string;
        services: string;
        language: string;
    };
    hero: {
        eyebrow: string;
        title: string;
        body: string;
        selectPath: string;
        meetTeam: string;
        teamEyebrow: string;
        coFounder: string;
    };
    process: {
        eyebrow: string;
        title: string;
        selectedPath: string;
        servicesCta: string;
        faqCta: string;
        audienceTitles: Record<AudienceKey, string>;
        groups: Record<AudienceKey, {
            key: AudienceKey;
            title: string;
            headline: string;
            description: string;
            points: ReadonlyArray<{
                title: string;
                lead: string;
                description: string;
            }>;
        }>;
    };
    faq: {
        eyebrow: string;
        title: string;
        groups: Record<AudienceKey, {
            items: Array<{
                question: string;
                answer: string;
            }>;
            disclaimer?: string;
        }>;
    };
    services: {
        eyebrow: string;
        title: string;
        groups: Record<AudienceKey, {
            intro: string;
            items: ReadonlyArray<{
                title: string;
                description: string;
            }>;
        }>;
    };
    about: {
        eyebrow: string;
        title: string;
        description: string;
        coFounder: string;
        members: ReadonlyArray<{
            name: string;
            shortName: string;
            highlight?: string;
            paragraphs: ReadonlyArray<string>;
        }>;
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        emailLabel: string;
        phoneLabel: string;
        openMap: string;
        form: {
            name: string;
            phone: string;
            email: string;
            message: string;
            placeholder: string;
            requiredError: string;
            success: string;
            send: string;
            subject: string;
            bodyName: string;
            bodyEmail: string;
            bodyPhone: string;
            bodyPhoneEmpty: string;
            bodyMessage: string;
        };
    };
};
const englishProcessGroups = {
    individual: processGroups[0],
    business: processGroups[1],
};
const englishTeamMembers = [
    {
        "name": "Chido Bennadette Hanyani",
        "shortName": "Benna",
        "highlight": "Benna is a legal professional by education and experience. At E&B Partners, she focuses on the administrative side of clients' cases.",
        "paragraphs": [
            "Chido Bennadette Hanyani, known to her clients as Benna, has over 8 years of international professional experience, including in migration, employment, compliance and corporate matters.",
            "Having worked in Malaysia, South Africa and Poland, she understands first-hand what it means to start life and work in a new country. At E&B Partners, she helps clients go through formalities calmly, with a clear plan for the next steps.",
            "She holds an LLB Laws degree from the University of London and an LLM in International and European Law from the University of Wroclaw."
        ]
    },
    {
        "name": "Ewelina Bojczuk",
        "shortName": "Ewelina",
        "highlight": "Ewelina is a legal professional by education and experience. At E&B Partners, she focuses on the administrative side of clients' cases.",
        "paragraphs": [
            "Ewelina Bojczuk has over 9 years of experience supporting individuals, entrepreneurs and companies in administrative, employment, corporate and migration-related matters.",
            "She knows the Polish administrative system and how offices work in practice. At E&B Partners, she helps foreign nationals and companies organize their documents, employer obligations and migration procedures.",
            "She holds a Master's degree in Law from the University of Silesia in Katowice. Her approach is structured and precise, so that complex procedures become easier to understand and manage."
        ]
    }
];
const en: SiteCopy = {
    header: {
        individual: "Individual Client",
        individualShort: "Individual",
        business: "Business Client",
        businessShort: "Business",
        about: "About us",
        contact: "Contact us",
        faq: "FAQ",
        services: "Scope of services",
        language: "Choose language",
    },
    hero: {
        eyebrow: "Residence paperwork support",
        title: "Helping foreign nationals and businesses handle paperwork in Poland.",
        body: "We collect documents, fill in forms using the information you provide, and contact offices about organizational matters.",
        selectPath: "Select your path",
        meetTeam: "Meet our team",
        teamEyebrow: "E&B Partners team",
        coFounder: "Co-Founder",
    },
    process: {
        eyebrow: "Choose your path",
        title: "Support tailored to your situation",
        selectedPath: "Selected path",
        servicesCta: "Scope of services",
        faqCta: "View FAQ",
        audienceTitles: {
            individual: "Individual Client",
            business: "Business Client",
        },
        groups: englishProcessGroups,
    },
    faq: {
        eyebrow: "FAQ",
        title: "Frequently Asked Questions",
        groups: faqGroups,
    },
    services: {
        eyebrow: "Offer",
        title: "Scope of services",
        groups: serviceGroups,
    },
    about: {
        eyebrow: "About us",
        title: "Meet the team behind E&B Partners",
        description: "We combine international experience with an organized approach to documents and administrative paperwork.",
        coFounder: "Co-Founder",
        members: englishTeamMembers,
    },
    contact: {
        eyebrow: "Contact",
        title: "Tell us what you need to solve.",
        description: "Tell us which formality you need help with, the deadline stated by the office and which documents you already have.",
        emailLabel: "E-mail",
        phoneLabel: "Contact number",
        openMap: "Open map",
        form: {
            name: "Name and surname *",
            phone: "Phone",
            email: "E-mail *",
            message: "Message *",
            placeholder: "Tell us briefly what happened, what deadline applies, and what kind of support you need.",
            requiredError: "Please complete the required fields: name, e-mail and message.",
            success: "Your e-mail app should open with a prepared message.",
            send: "Send",
            subject: "E&B Partners paperwork support enquiry",
            bodyName: "Name",
            bodyEmail: "Email",
            bodyPhone: "Phone",
            bodyPhoneEmpty: "Not provided",
            bodyMessage: "Message",
        },
    },
};
export const siteCopy: Record<Locale, SiteCopy> = {
    en,
    pl: {
        header: {
            individual: "Klient indywidualny",
            individualShort: "Indywidualny",
            business: "Klient biznesowy",
            businessShort: "Biznesowy",
            about: "O nas",
            contact: "Skontaktuj się",
            faq: "FAQ",
            services: "Zakres usług",
            language: "Wybierz język",
        },
        hero: {
            eyebrow: "Formalności pobytowe i dokumentacja zatrudnienia",
            title: "Pomagamy cudzoziemcom i firmom uporządkować formalności w Polsce.",
            body: "Kompletujemy dokumentację związaną z pobytem i pracą cudzoziemców w Polsce, przygotowujemy ją do złożenia oraz zapewniamy kontakt z urzędami w sprawach organizacyjnych.",
            selectPath: "Wybierz swoją ścieżkę",
            meetTeam: "Poznaj nasz zespół",
            teamEyebrow: "Zespół E&B Partners",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Wybierz ścieżkę",
            title: "Wsparcie dopasowane do Twojej sytuacji",
            selectedPath: "Wybrana ścieżka",
            servicesCta: "Zakres usług",
            faqCta: "Zobacz FAQ",
            audienceTitles: {
                individual: "Klient indywidualny",
                business: "Klient biznesowy",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Klient indywidualny",
                    "headline": "Dla cudzoziemców potrzebujących wsparcia w formalnościach pobytowych i związanych z pracą.",
                    "description": "Zapewniamy obsługę administracyjną dokumentacji związanej z legalnym pobytem i pracą cudzoziemców w Polsce.",
                    "points": [
                        {
                            "title": "Dokumentacja pobytowa",
                            "lead": "",
                            "description": "Kompletujemy dokumentację do wniosków o udzielenie zezwolenia na pobyt czasowy, pobyt stały oraz pobyt rezydenta długoterminowego UE, zgodnie z wykazem właściwego urzędu."
                        },
                        {
                            "title": "Dokumentacja dotycząca pracy cudzoziemca",
                            "lead": "",
                            "description": "Pomagamy zgromadzić załączniki dotyczące zatrudnienia do spraw pobytowych i związanych z zezwoleniem na pracę. Porządkujemy materiały przekazane przez klienta i pracodawcę."
                        },
                        {
                            "title": "Uzupełnianie dokumentacji na wezwanie urzędu",
                            "lead": "",
                            "description": "Pomagamy skompletować brakujące załączniki wskazane w wezwaniu i przygotować je do przekazania w terminie podanym przez urząd."
                        },
                        {
                            "title": "Kontakt z urzędami i organizacja wizyt",
                            "lead": "",
                            "description": "Kontaktujemy się z urzędami w sprawach organizacyjnych, dotyczących dokumentacji oraz statusu wniosku. Pomagamy również w umawianiu wizyt, z uwzględnieniem wymaganych zgód i upoważnień."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Klient biznesowy",
                    "headline": "Dla pracodawców zatrudniających cudzoziemców i organizujących ich dokumentację.",
                    "description": "Wspieramy pracodawców w przygotowaniu i organizacji dokumentacji związanej z legalnym zatrudnieniem oraz pobytem cudzoziemców w Polsce.",
                    "points": [
                        {
                            "title": "Dokumentacja zatrudnienia cudzoziemców",
                            "lead": "",
                            "description": "Kompletujemy dokumentację do wniosków o zezwolenie na pracę oraz innych zgłoszeń związanych z zatrudnieniem cudzoziemców, według wymagań właściwego urzędu."
                        },
                        {
                            "title": "Załączniki pracodawcy do spraw pobytowych",
                            "lead": "",
                            "description": "Na podstawie danych przekazanych przez firmę przygotowujemy załączniki dotyczące zatrudnienia, wymagane w sprawach pobytowych pracowników."
                        },
                        {
                            "title": "Koordynacja obiegu dokumentów",
                            "lead": "",
                            "description": "Porządkujemy materiały przekazane przez pracodawcę i pracownika. Zestawiamy je z wykazem urzędu i wskazujemy pozycje wymagające uzupełnienia."
                        },
                        {
                            "title": "Stała obsługa administracyjna",
                            "lead": "",
                            "description": "Zapewniamy bieżącą pomoc w przygotowaniu dokumentacji pobytowej i związanej z zatrudnieniem cudzoziemców. Zakres współpracy ustalamy odpowiednio do liczby pracowników i organizacji pracy firmy."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Najczęściej zadawane pytania",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "Jakie sprawy obejmuje Wasza pomoc?",
                            "answer": "Pomagamy przygotować dokumentację związaną z pobytem i pracą cudzoziemców w Polsce. Kompletujemy załączniki, przygotowujemy wnioski na podstawie przekazanych danych oraz kontaktujemy się z urzędami w sprawach organizacyjnych."
                        },
                        {
                            "question": "Czy pomagacie uzupełnić dokumenty na wezwanie urzędu?",
                            "answer": "Tak. Na podstawie otrzymanego wezwania pomagamy zgromadzić wskazane załączniki i przygotować je do przekazania w terminie określonym przez urząd."
                        },
                        {
                            "question": "Jak rozpocząć współpracę?",
                            "answer": "Przekaż nam informację o rodzaju sprawy, wykaz wymaganych załączników lub wezwanie urzędu oraz posiadaną dokumentację. Ustalimy zakres pomocy administracyjnej."
                        },
                        {
                            "question": "Czy pracujecie tylko we Wrocławiu?",
                            "answer": "Nasze biuro jest we Wrocławiu, ale pomagamy też zdalnie. Dokumenty i pytania można przesłać elektronicznie, a jeśli potrzebne jest spotkanie, umawiamy je z wyprzedzeniem."
                        },
                        {
                            "question": "Ile kosztuje Wasza pomoc?",
                            "answer": "Cena zależy od rodzaju sprawy i zakresu pomocy. Podajemy ją po krótkiej rozmowie, zanim zaczniemy pracę."
                        },
                        {
                            "question": "W jakich językach możemy rozmawiać?",
                            "answer": "Możesz pisać do nas po angielsku lub po polsku. Jeśli łatwiej Ci w innym języku, daj znać, a znajdziemy sposób, żeby się porozumieć."
                        },
                        {
                            "question": "Czy gwarantujecie pozytywną decyzję albo konkretny termin?",
                            "answer": "Nie. Decyzja i czas rozpatrzenia sprawy zależą od urzędu. Naszą rolą jest pomoc w tym, żeby dokumenty były kompletne, uporządkowane i złożone na czas."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "Czy możecie pomóc przy dokumentacji do zezwolenia na pracę?",
                            "answer": "Tak. Na podstawie danych przekazanych przez pracodawcę przygotowujemy dokumentację do złożenia zgodnie z wykazem właściwego urzędu."
                        },
                        {
                            "question": "Czy kompletujecie załączniki pracodawcy do spraw pobytowych?",
                            "answer": "Tak. Pomagamy przygotować załączniki dotyczące zatrudnienia oraz uporządkować materiały przekazane przez firmę i pracownika."
                        },
                        {
                            "question": "Czy oferujecie stałą współpracę z firmami?",
                            "answer": "Tak. Możemy ustalić stały zakres pomocy administracyjnej przy dokumentacji pobytowej i związanej z zatrudnieniem, dostosowany do liczby pracowników i potrzeb organizacyjnych firmy."
                        },
                        {
                            "question": "Czy przypominacie, kiedy pracownikom kończą się zezwolenia?",
                            "answer": "Tak. W ramach kalendarza terminów pilnujemy, kiedy wygasają zezwolenia na pracę i karty pobytu, i przypominamy o tym z wyprzedzeniem, żeby był czas na przygotowanie dokumentów."
                        },
                        {
                            "question": "Jak wygląda stała obsługa?",
                            "answer": "Ustalamy plan dopasowany do liczby pracowników, ze stałym harmonogramem prac i miesięcznym raportem o stanie dokumentów każdej osoby."
                        },
                        {
                            "question": "Jak ustalacie cenę dla firmy?",
                            "answer": "Cena zależy od liczby pracowników i zakresu pomocy. Przedstawiamy ją po rozmowie o potrzebach firmy."
                        },
                        {
                            "question": "Czy współpracujecie z firmami spoza Wrocławia?",
                            "answer": "Tak. Wspieramy pracodawców z całej Polski zdalnie. Dokumenty można przesyłać elektronicznie, a spotkania w razie potrzeby umawiamy z wyprzedzeniem."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Oferta",
            title: "Zakres usług",
            groups: {
                "individual": {
                    "intro": "Zapewniamy obsługę administracyjną dokumentacji związanej z legalnym pobytem i pracą cudzoziemców w Polsce.",
                    "items": [
                        {
                            "title": "Dokumentacja pobytowa",
                            "description": "Kompletujemy dokumentację do wniosków o udzielenie zezwolenia na pobyt czasowy, pobyt stały oraz pobyt rezydenta długoterminowego UE, zgodnie z wykazem właściwego urzędu."
                        },
                        {
                            "title": "Dokumentacja dotycząca pracy cudzoziemca",
                            "description": "Pomagamy zgromadzić załączniki dotyczące zatrudnienia do spraw pobytowych i związanych z zezwoleniem na pracę. Porządkujemy materiały przekazane przez klienta i pracodawcę."
                        },
                        {
                            "title": "Przygotowanie dokumentów do złożenia",
                            "description": "Na podstawie przekazanych danych przygotowujemy wnioski i załączniki do podpisu oraz złożenia we właściwym urzędzie."
                        },
                        {
                            "title": "Uzupełnianie dokumentacji na wezwanie urzędu",
                            "description": "Pomagamy skompletować brakujące załączniki wskazane w wezwaniu i przygotować je do przekazania w terminie podanym przez urząd."
                        },
                        {
                            "title": "Dokumenty potwierdzające okoliczności pobytu",
                            "description": "Porządkujemy załączniki dotyczące m.in. miejsca zamieszkania, ubezpieczenia, zatrudnienia, studiów lub więzi rodzinnych, stosownie do wykazu wymaganego w danej sprawie."
                        },
                        {
                            "title": "Kontakt z urzędami i organizacja wizyt",
                            "description": "Kontaktujemy się z urzędami w sprawach organizacyjnych, dotyczących dokumentacji oraz statusu wniosku. Pomagamy również w umawianiu wizyt, z uwzględnieniem wymaganych zgód i upoważnień."
                        }
                    ]
                },
                "business": {
                    "intro": "Wspieramy pracodawców w przygotowaniu i organizacji dokumentacji związanej z legalnym zatrudnieniem oraz pobytem cudzoziemców w Polsce.",
                    "items": [
                        {
                            "title": "Dokumentacja zatrudnienia cudzoziemców",
                            "description": "Kompletujemy dokumentację do wniosków o zezwolenie na pracę oraz innych zgłoszeń związanych z zatrudnieniem cudzoziemców, według wymagań właściwego urzędu."
                        },
                        {
                            "title": "Załączniki pracodawcy do spraw pobytowych",
                            "description": "Na podstawie danych przekazanych przez firmę przygotowujemy załączniki dotyczące zatrudnienia, wymagane w sprawach pobytowych pracowników."
                        },
                        {
                            "title": "Koordynacja obiegu dokumentów",
                            "description": "Porządkujemy materiały przekazane przez pracodawcę i pracownika. Zestawiamy je z wykazem urzędu i wskazujemy pozycje wymagające uzupełnienia."
                        },
                        {
                            "title": "Uzupełnienia dokumentacji i kontakt z urzędami",
                            "description": "Kompletujemy załączniki wskazane w wezwaniach oraz kontaktujemy się w sprawie dokumentów, wizyt i statusu złożonych wniosków."
                        },
                        {
                            "title": "Stała obsługa administracyjna",
                            "description": "Zapewniamy bieżącą pomoc w przygotowaniu dokumentacji pobytowej i związanej z zatrudnieniem cudzoziemców. Zakres współpracy ustalamy odpowiednio do liczby pracowników i organizacji pracy firmy."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "O nas",
            title: "Poznaj zespół E&B Partners",
            description: "Łączymy międzynarodowe doświadczenie z uporządkowanym podejściem do dokumentów i formalności administracyjnych.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Benna jest prawniczką z wykształcenia i doświadczenia zawodowego. W E&B Partners zajmuje się administracyjną stroną spraw klientów.",
                    "paragraphs": [
                        "Chido Bennadette Hanyani, dla klientów Benna, ma ponad 8 lat międzynarodowego doświadczenia zawodowego, m.in. w obszarze migracji, zatrudnienia, compliance i spraw korporacyjnych.",
                        "Pracowała w Malezji, RPA i Polsce, więc dobrze rozumie sytuację osób, które zaczynają życie i pracę w nowym kraju. W E&B Partners pomaga klientom przejść przez formalności spokojnie, z jasnym planem kolejnych kroków.",
                        "Ukończyła studia prawnicze (LLB) na Uniwersytecie Londyńskim oraz prawo międzynarodowe i europejskie (LLM) na Uniwersytecie Wrocławskim."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Ewelina jest prawniczką z wykształcenia i doświadczenia zawodowego. W E&B Partners zajmuje się administracyjną stroną spraw klientów.",
                    "paragraphs": [
                        "Ewelina Bojczuk ma ponad 9 lat doświadczenia we wspieraniu osób indywidualnych, przedsiębiorców i firm w sprawach administracyjnych, pracowniczych, korporacyjnych i migracyjnych.",
                        "Dobrze zna polski system administracyjny i sposób pracy urzędów. W E&B Partners pomaga cudzoziemcom i firmom uporządkować dokumenty, obowiązki pracodawcy i procedury migracyjne.",
                        "Ukończyła studia magisterskie na kierunku Nauki Prawne na Uniwersytecie Śląskim w Katowicach. Pracuje w sposób uporządkowany i precyzyjny, tak żeby złożone procedury były łatwiejsze do zrozumienia."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "Kontakt",
            title: "Powiedz nam, co trzeba rozwiązać.",
            description: "Prześlij informację o formalności, terminie wskazanym przez urząd i dokumentach, które już masz.",
            emailLabel: "E-mail",
            phoneLabel: "Numer kontaktowy",
            openMap: "Otwórz mapę",
            form: {
                name: "Imię i nazwisko *",
                phone: "Telefon",
                email: "E-mail *",
                message: "Wiadomość *",
                placeholder: "Napisz krótko, co się wydarzyło, jaki termin obowiązuje i jakiego wsparcia potrzebujesz.",
                requiredError: "Uzupełnij wymagane pola: imię, e-mail i wiadomość.",
                success: "Aplikacja pocztowa powinna otworzyć gotową wiadomość.",
                send: "Wyślij",
                subject: "Zapytanie o pomoc w formalnościach E&B Partners",
                bodyName: "Imię i nazwisko",
                bodyEmail: "Email",
                bodyPhone: "Telefon",
                bodyPhoneEmpty: "Nie podano",
                bodyMessage: "Wiadomość",
            },
        },
    },
    uk: {
        ...en,
        header: {
            individual: "Індивідуальний клієнт",
            individualShort: "Індивід.",
            business: "Бізнес-клієнт",
            businessShort: "Бізнес",
            about: "Про нас",
            contact: "Зв'язатися",
            faq: "FAQ",
            services: "Послуги",
            language: "Оберіть мову",
        },
        hero: {
            eyebrow: "Допомога з документами для перебування",
            title: "Допомагаємо іноземцям і компаніям упорядкувати документи в Польщі.",
            body: "Комплектуємо документи, заповнюємо формуляри на основі наданих даних і контактуємо з установами з організаційних питань.",
            selectPath: "Оберіть свій шлях",
            meetTeam: "Познайомитися з командою",
            teamEyebrow: "Команда E&B Partners",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Оберіть свій шлях",
            title: "Підтримка відповідно до вашої ситуації",
            selectedPath: "Обраний шлях",
            servicesCta: "Послуги",
            faqCta: "Переглянути FAQ",
            audienceTitles: {
                individual: "Індивідуальний клієнт",
                business: "Бізнес-клієнт",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Індивідуальний клієнт",
                    "headline": "Для іноземців, яким потрібна допомога з документами та формулярами.",
                    "description": "Комплектуємо документи, заповнюємо формуляри на основі наданих даних і контактуємо з установами з організаційних питань.",
                    "points": [
                        {
                            "title": "Комплектування документів",
                            "lead": "",
                            "description": "Упорядковуємо надані документи й комплектуємо їх за переліком установи."
                        },
                        {
                            "title": "Заповнення формулярів",
                            "lead": "",
                            "description": "Заповнюємо формуляри даними клієнта та готуємо їх до підпису."
                        },
                        {
                            "title": "Контакт з установами",
                            "lead": "",
                            "description": "Контактуємо з установами щодо документів, організації візитів і стану поданих заяв."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Бізнес-клієнт",
                    "headline": "Для компаній, яким потрібна допомога з документами іноземних працівників.",
                    "description": "Комплектуємо документи, заповнюємо формуляри на основі наданих даних і контактуємо з установами з організаційних питань.",
                    "points": [
                        {
                            "title": "Комплектування документів",
                            "lead": "",
                            "description": "Упорядковуємо надані документи й комплектуємо їх за переліком установи."
                        },
                        {
                            "title": "Заповнення формулярів",
                            "lead": "",
                            "description": "Заповнюємо формуляри даними клієнта та готуємо їх до підпису."
                        },
                        {
                            "title": "Контакт з установами",
                            "lead": "",
                            "description": "Контактуємо з установами щодо документів, організації візитів і стану поданих заяв."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Поширені запитання",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "З чим ви можете допомогти?",
                            "answer": "Допомагаємо комплектувати документи, заповнювати формуляри та контактувати з установами. Повідомте, якої формальності стосується ваша справа."
                        },
                        {
                            "question": "Які документи підготувати?",
                            "answer": "Надішліть перелік установи та наявні документи. Допоможемо їх упорядкувати й визначити відсутні позиції з переліку."
                        },
                        {
                            "question": "Чи можете ви зв’язатися з установою?",
                            "answer": "Так. Контактуємо з організаційних питань, щодо документів і стану заяви. Перед контактом узгоджуємо необхідну згоду або уповноваження."
                        },
                        {
                            "question": "Ви працюєте тільки у Вроцлаві?",
                            "answer": "Наш офіс у Вроцлаві, але ми допомагаємо і дистанційно. Документи та запитання можна надіслати електронно, а якщо потрібна зустріч, ми домовляємося про неї заздалегідь."
                        },
                        {
                            "question": "Скільки коштує ваша допомога?",
                            "answer": "Ціна залежить від типу справи та обсягу допомоги. Ми називаємо її після короткої розмови, до початку роботи."
                        },
                        {
                            "question": "Якими мовами можна спілкуватися?",
                            "answer": "Ви можете писати нам англійською або польською. Якщо вам зручніше іншою мовою, повідомте нас, і ми знайдемо спосіб порозумітися."
                        },
                        {
                            "question": "Чи гарантуєте ви позитивне рішення або конкретний строк?",
                            "answer": "Ні. Рішення і строк розгляду залежать від установи. Наше завдання — допомогти, щоб документи були повними, впорядкованими та подані вчасно."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "Чи підтримуєте компанії регулярно?",
                            "answer": "Так. Обсяг і частоту допомоги з документами, формулярами та контактом з установами узгоджуємо з кожною компанією окремо."
                        },
                        {
                            "question": "Які документи підготувати?",
                            "answer": "Надішліть перелік установи та наявні документи. Допоможемо їх упорядкувати й визначити відсутні позиції з переліку."
                        },
                        {
                            "question": "Чи можете ви зв’язатися з установою?",
                            "answer": "Так. Контактуємо з організаційних питань, щодо документів і стану заяви. Перед контактом узгоджуємо необхідну згоду або уповноваження."
                        },
                        {
                            "question": "Чи нагадуєте ви, коли в працівників закінчуються дозволи?",
                            "answer": "Так. У межах календаря строків ми стежимо, коли закінчуються дозволи на роботу та карти побуту, і нагадуємо про це заздалегідь, щоб був час підготувати документи."
                        },
                        {
                            "question": "Як виглядає постійне обслуговування?",
                            "answer": "Ми погоджуємо план відповідно до кількості працівників, з постійним графіком робіт і щомісячним звітом про стан документів кожної особи."
                        },
                        {
                            "question": "Як визначається ціна для компанії?",
                            "answer": "Ціна залежить від кількості працівників та обсягу допомоги. Ми представляємо її після розмови про потреби компанії."
                        },
                        {
                            "question": "Чи працюєте ви з компаніями не з Вроцлава?",
                            "answer": "Так. Ми дистанційно підтримуємо роботодавців з усієї Польщі. Документи можна надсилати електронно, а зустрічі за потреби призначаємо заздалегідь."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Пропозиція",
            title: "Послуги",
            groups: {
                "individual": {
                    "intro": "Комплектуємо документи, заповнюємо формуляри на основі наданих даних і контактуємо з установами з організаційних питань.",
                    "items": [
                        {
                            "title": "Комплектування документів",
                            "description": "Упорядковуємо надані документи й комплектуємо їх за переліком установи."
                        },
                        {
                            "title": "Заповнення формулярів",
                            "description": "Заповнюємо формуляри даними клієнта та готуємо їх до підпису."
                        },
                        {
                            "title": "Контакт з установами",
                            "description": "Контактуємо з установами щодо документів, організації візитів і стану поданих заяв."
                        }
                    ]
                },
                "business": {
                    "intro": "Комплектуємо документи, заповнюємо формуляри на основі наданих даних і контактуємо з установами з організаційних питань.",
                    "items": [
                        {
                            "title": "Комплектування документів",
                            "description": "Упорядковуємо надані документи й комплектуємо їх за переліком установи."
                        },
                        {
                            "title": "Заповнення формулярів",
                            "description": "Заповнюємо формуляри даними клієнта та готуємо їх до підпису."
                        },
                        {
                            "title": "Контакт з установами",
                            "description": "Контактуємо з установами щодо документів, організації візитів і стану поданих заяв."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "Про нас",
            title: "Познайомтеся з командою E&B Partners",
            description: "Поєднуємо міжнародний досвід з упорядкованим підходом до документів та адміністративних формальностей.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Бенна — юристка за освітою та професійним досвідом. В E&B Partners вона займається адміністративною стороною справ клієнтів.",
                    "paragraphs": [
                        "Чідо Беннадетт Ханьяні, для клієнтів Бенна, має понад 8 років міжнародного професійного досвіду, зокрема у сферах міграції, працевлаштування, compliance та корпоративних питань.",
                        "Вона працювала в Малайзії, Південній Африці та Польщі, тож добре розуміє, що означає починати життя і роботу в новій країні. В E&B Partners вона допомагає клієнтам спокійно пройти формальності, з чітким планом наступних кроків.",
                        "Вона має ступінь LLB Laws Університету Лондона та LLM з міжнародного і європейського права Вроцлавського університету."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Евеліна — юристка за освітою та професійним досвідом. В E&B Partners вона займається адміністративною стороною справ клієнтів.",
                    "paragraphs": [
                        "Евеліна Бойчук має понад 9 років досвіду підтримки приватних осіб, підприємців і компаній в адміністративних, трудових, корпоративних та міграційних питаннях.",
                        "Вона добре знає польську адміністративну систему і те, як працюють установи на практиці. В E&B Partners допомагає іноземцям і компаніям упорядкувати документи, обов'язки роботодавця та міграційні процедури.",
                        "Вона має магістерський ступінь з права Сілезького університету в Катовіце. Працює впорядковано й точно, щоб складні процедури було легше зрозуміти."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "Контакт",
            title: "Розкажіть, що потрібно вирішити.",
            description: "Повідомте про формальність, строк, зазначений установою, та документи, які вже маєте.",
            emailLabel: "E-mail",
            phoneLabel: "Контактний номер",
            openMap: "Відкрити мапу",
            form: {
                name: "Ім'я та прізвище *",
                phone: "Телефон",
                email: "E-mail *",
                message: "Повідомлення *",
                placeholder: "Коротко опишіть, що сталося, який строк діє та яка підтримка потрібна.",
                requiredError: "Заповніть обов'язкові поля: ім'я, e-mail і повідомлення.",
                success: "Поштова програма має відкрити підготовлене повідомлення.",
                send: "Надіслати",
                subject: "Запит про допомогу з документами E&B Partners",
                bodyName: "Ім'я",
                bodyEmail: "Email",
                bodyPhone: "Телефон",
                bodyPhoneEmpty: "Не вказано",
                bodyMessage: "Повідомлення",
            },
        },
    },
    ru: {
        ...en,
        header: {
            individual: "Частный клиент",
            individualShort: "Частный",
            business: "Бизнес-клиент",
            businessShort: "Бизнес",
            about: "О нас",
            contact: "Связаться",
            faq: "FAQ",
            services: "Услуги",
            language: "Выберите язык",
        },
        hero: {
            eyebrow: "Помощь с документами для пребывания",
            title: "Помогаем иностранцам и компаниям упорядочить документы в Польше.",
            body: "Комплектуем документы, заполняем формуляры на основе предоставленных данных и связываемся с учреждениями по организационным вопросам.",
            selectPath: "Выберите свой путь",
            meetTeam: "Познакомиться с командой",
            teamEyebrow: "Команда E&B Partners",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Выберите путь",
            title: "Поддержка под вашу ситуацию",
            selectedPath: "Выбранный путь",
            servicesCta: "Услуги",
            faqCta: "Смотреть FAQ",
            audienceTitles: {
                individual: "Частный клиент",
                business: "Бизнес-клиент",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Частный клиент",
                    "headline": "Для иностранцев, которым нужна помощь с документами и формулярами.",
                    "description": "Комплектуем документы, заполняем формуляры на основе предоставленных данных и связываемся с учреждениями по организационным вопросам.",
                    "points": [
                        {
                            "title": "Комплектование документов",
                            "lead": "",
                            "description": "Упорядочиваем предоставленные документы и комплектуем их по перечню учреждения."
                        },
                        {
                            "title": "Заполнение формуляров",
                            "lead": "",
                            "description": "Заполняем формуляры данными клиента и готовим их к подписи."
                        },
                        {
                            "title": "Контакт с учреждениями",
                            "lead": "",
                            "description": "Связываемся с учреждениями по вопросам документов, организации визитов и статуса поданных заявлений."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Бизнес-клиент",
                    "headline": "Для компаний, которым нужна помощь с документами иностранных сотрудников.",
                    "description": "Комплектуем документы, заполняем формуляры на основе предоставленных данных и связываемся с учреждениями по организационным вопросам.",
                    "points": [
                        {
                            "title": "Комплектование документов",
                            "lead": "",
                            "description": "Упорядочиваем предоставленные документы и комплектуем их по перечню учреждения."
                        },
                        {
                            "title": "Заполнение формуляров",
                            "lead": "",
                            "description": "Заполняем формуляры данными клиента и готовим их к подписи."
                        },
                        {
                            "title": "Контакт с учреждениями",
                            "lead": "",
                            "description": "Связываемся с учреждениями по вопросам документов, организации визитов и статуса поданных заявлений."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Часто задаваемые вопросы",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "С чем вы можете помочь?",
                            "answer": "Помогаем комплектовать документы, заполнять формуляры и связываться с учреждениями. Сообщите, какой формальности касается ваше дело."
                        },
                        {
                            "question": "Какие документы подготовить?",
                            "answer": "Пришлите перечень учреждения и имеющиеся документы. Поможем их упорядочить и определить недостающие позиции из перечня."
                        },
                        {
                            "question": "Можете ли вы связаться с учреждением?",
                            "answer": "Да. Связываемся по организационным вопросам, документам и статусу заявления. Перед контактом согласуем необходимое согласие или полномочия."
                        },
                        {
                            "question": "Вы работаете только во Вроцлаве?",
                            "answer": "Наш офис во Вроцлаве, но мы помогаем и дистанционно. Документы и вопросы можно отправить электронно, а если нужна встреча, мы договариваемся о ней заранее."
                        },
                        {
                            "question": "Сколько стоит ваша помощь?",
                            "answer": "Цена зависит от типа дела и объема помощи. Мы называем ее после короткого разговора, до начала работы."
                        },
                        {
                            "question": "На каких языках можно общаться?",
                            "answer": "Вы можете писать нам на английском или польском. Если вам удобнее другой язык, сообщите нам, и мы найдем способ понять друг друга."
                        },
                        {
                            "question": "Гарантируете ли вы положительное решение или конкретный срок?",
                            "answer": "Нет. Решение и срок рассмотрения зависят от учреждения. Наша задача — помочь, чтобы документы были полными, упорядоченными и поданы вовремя."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "Оказываете ли вы регулярную помощь компаниям?",
                            "answer": "Да. Объём и частоту помощи с документами, формулярами и контактом с учреждениями согласуем с каждой компанией отдельно."
                        },
                        {
                            "question": "Какие документы подготовить?",
                            "answer": "Пришлите перечень учреждения и имеющиеся документы. Поможем их упорядочить и определить недостающие позиции из перечня."
                        },
                        {
                            "question": "Можете ли вы связаться с учреждением?",
                            "answer": "Да. Связываемся по организационным вопросам, документам и статусу заявления. Перед контактом согласуем необходимое согласие или полномочия."
                        },
                        {
                            "question": "Напоминаете ли вы, когда у сотрудников заканчиваются разрешения?",
                            "answer": "Да. В рамках календаря сроков мы следим, когда истекают разрешения на работу и карты побыту, и заранее напоминаем об этом, чтобы было время подготовить документы."
                        },
                        {
                            "question": "Как выглядит постоянное обслуживание?",
                            "answer": "Мы согласовываем план с учетом количества сотрудников, с постоянным графиком работ и ежемесячным отчетом о состоянии документов каждого человека."
                        },
                        {
                            "question": "Как определяется цена для компании?",
                            "answer": "Цена зависит от количества сотрудников и объема помощи. Мы представляем ее после разговора о потребностях компании."
                        },
                        {
                            "question": "Работаете ли вы с компаниями не из Вроцлава?",
                            "answer": "Да. Мы дистанционно поддерживаем работодателей по всей Польше. Документы можно отправлять электронно, а встречи при необходимости назначаем заранее."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Предложение",
            title: "Услуги",
            groups: {
                "individual": {
                    "intro": "Комплектуем документы, заполняем формуляры на основе предоставленных данных и связываемся с учреждениями по организационным вопросам.",
                    "items": [
                        {
                            "title": "Комплектование документов",
                            "description": "Упорядочиваем предоставленные документы и комплектуем их по перечню учреждения."
                        },
                        {
                            "title": "Заполнение формуляров",
                            "description": "Заполняем формуляры данными клиента и готовим их к подписи."
                        },
                        {
                            "title": "Контакт с учреждениями",
                            "description": "Связываемся с учреждениями по вопросам документов, организации визитов и статуса поданных заявлений."
                        }
                    ]
                },
                "business": {
                    "intro": "Комплектуем документы, заполняем формуляры на основе предоставленных данных и связываемся с учреждениями по организационным вопросам.",
                    "items": [
                        {
                            "title": "Комплектование документов",
                            "description": "Упорядочиваем предоставленные документы и комплектуем их по перечню учреждения."
                        },
                        {
                            "title": "Заполнение формуляров",
                            "description": "Заполняем формуляры данными клиента и готовим их к подписи."
                        },
                        {
                            "title": "Контакт с учреждениями",
                            "description": "Связываемся с учреждениями по вопросам документов, организации визитов и статуса поданных заявлений."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "О нас",
            title: "Познакомьтесь с командой E&B Partners",
            description: "Объединяем международный опыт с упорядоченным подходом к документам и административным формальностям.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Бенна — юрист по образованию и профессиональному опыту. В E&B Partners она занимается административной стороной дел клиентов.",
                    "paragraphs": [
                        "Чидо Беннадетт Ханьяни, для клиентов Бенна, имеет более 8 лет международного профессионального опыта, в том числе в сферах миграции, трудоустройства, compliance и корпоративных вопросов.",
                        "Она работала в Малайзии, Южной Африке и Польше, поэтому хорошо понимает, что значит начинать жизнь и работу в новой стране. В E&B Partners она помогает клиентам спокойно пройти формальности, с четким планом следующих шагов.",
                        "Она имеет степень LLB Laws Лондонского университета и LLM по международному и европейскому праву Вроцлавского университета."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Эвелина — юрист по образованию и профессиональному опыту. В E&B Partners она занимается административной стороной дел клиентов.",
                    "paragraphs": [
                        "Эвелина Бойчук имеет более 9 лет опыта поддержки частных лиц, предпринимателей и компаний в административных, трудовых, корпоративных и миграционных вопросах.",
                        "Она хорошо знает польскую административную систему и то, как учреждения работают на практике. В E&B Partners помогает иностранцам и компаниям упорядочить документы, обязанности работодателя и миграционные процедуры.",
                        "Она имеет степень магистра права Силезского университета в Катовице. Работает упорядоченно и точно, чтобы сложные процедуры было легче понять."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "Контакт",
            title: "Расскажите, что нужно решить.",
            description: "Сообщите о формальности, сроке, указанном учреждением, и документах, которые уже есть.",
            emailLabel: "E-mail",
            phoneLabel: "Контактный номер",
            openMap: "Открыть карту",
            form: {
                name: "Имя и фамилия *",
                phone: "Телефон",
                email: "E-mail *",
                message: "Сообщение *",
                placeholder: "Кратко опишите, что произошло, какой срок действует и какая поддержка нужна.",
                requiredError: "Заполните обязательные поля: имя, e-mail и сообщение.",
                success: "Почтовое приложение должно открыть подготовленное сообщение.",
                send: "Отправить",
                subject: "Запрос о помощи с документами E&B Partners",
                bodyName: "Имя",
                bodyEmail: "Email",
                bodyPhone: "Телефон",
                bodyPhoneEmpty: "Не указано",
                bodyMessage: "Сообщение",
            },
        },
    },
    es: {
        ...en,
        header: {
            individual: "Cliente individual",
            individualShort: "Individual",
            business: "Cliente empresa",
            businessShort: "Empresa",
            about: "Sobre nosotros",
            contact: "Contactar",
            faq: "FAQ",
            services: "Servicios",
            language: "Elegir idioma",
        },
        hero: {
            eyebrow: "Apoyo con los trámites de residencia",
            title: "Ayudamos a extranjeros y empresas con sus trámites en Polonia.",
            body: "Reunimos documentos, rellenamos formularios con los datos proporcionados y contactamos con las oficinas para cuestiones organizativas.",
            selectPath: "Elige tu camino",
            meetTeam: "Conoce al equipo",
            teamEyebrow: "Equipo E&B Partners",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Elige tu camino",
            title: "Apoyo adaptado a tu situación",
            selectedPath: "Camino elegido",
            servicesCta: "Servicios",
            faqCta: "Ver FAQ",
            audienceTitles: {
                individual: "Cliente individual",
                business: "Cliente empresa",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Cliente individual",
                    "headline": "Para extranjeros que necesitan ayuda con documentos y formularios.",
                    "description": "Reunimos documentos, rellenamos formularios con los datos proporcionados y contactamos con las oficinas para cuestiones organizativas.",
                    "points": [
                        {
                            "title": "Recopilación de documentos",
                            "lead": "",
                            "description": "Organizamos los documentos proporcionados y los reunimos según la lista de la oficina."
                        },
                        {
                            "title": "Cumplimentación de formularios",
                            "lead": "",
                            "description": "Rellenamos formularios con los datos del cliente y los preparamos para su firma."
                        },
                        {
                            "title": "Contacto con las oficinas",
                            "lead": "",
                            "description": "Contactamos con las oficinas sobre documentos, organización de citas y estado de las solicitudes presentadas."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Cliente empresa",
                    "headline": "Para empresas que necesitan ayuda con los documentos de sus empleados extranjeros.",
                    "description": "Reunimos documentos, rellenamos formularios con los datos proporcionados y contactamos con las oficinas para cuestiones organizativas.",
                    "points": [
                        {
                            "title": "Recopilación de documentos",
                            "lead": "",
                            "description": "Organizamos los documentos proporcionados y los reunimos según la lista de la oficina."
                        },
                        {
                            "title": "Cumplimentación de formularios",
                            "lead": "",
                            "description": "Rellenamos formularios con los datos del cliente y los preparamos para su firma."
                        },
                        {
                            "title": "Contacto con las oficinas",
                            "lead": "",
                            "description": "Contactamos con las oficinas sobre documentos, organización de citas y estado de las solicitudes presentadas."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Preguntas frecuentes",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "¿En qué podéis ayudarme?",
                            "answer": "Ayudamos a reunir documentos, rellenar formularios y contactar con las oficinas. Indícanos con qué trámite necesitas ayuda."
                        },
                        {
                            "question": "¿Qué documentos debo preparar?",
                            "answer": "Envíanos la lista de la oficina y los documentos que ya tienes. Ayudamos a organizarlos e identificar los elementos que faltan de esa lista."
                        },
                        {
                            "question": "¿Podéis contactar con la oficina?",
                            "answer": "Sí. Contactamos sobre cuestiones organizativas, documentos y estado de solicitudes. Antes del contacto acordamos el consentimiento o la autorización necesarios."
                        },
                        {
                            "question": "¿Trabajáis solo en Wrocław?",
                            "answer": "Nuestra oficina está en Wrocław, pero también ayudamos a distancia. Los documentos y las preguntas se pueden enviar por vía electrónica y, si hace falta una reunión, la concertamos con antelación."
                        },
                        {
                            "question": "¿Cuánto cuesta vuestra ayuda?",
                            "answer": "El precio depende del tipo de trámite y del alcance de la ayuda. Te lo indicamos tras una breve conversación, antes de empezar."
                        },
                        {
                            "question": "¿En qué idiomas podemos hablar?",
                            "answer": "Puedes escribirnos en inglés o en polaco. Si te resulta más fácil otro idioma, avísanos y buscaremos la manera de entendernos."
                        },
                        {
                            "question": "¿Garantizáis una decisión positiva o un plazo concreto?",
                            "answer": "No. La decisión y el plazo de tramitación dependen de la oficina. Nuestro papel es ayudar a que los documentos estén completos, ordenados y se presenten a tiempo."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "¿Ofrecéis apoyo continuo a empresas?",
                            "answer": "Sí. Acordamos con cada empresa el alcance y la frecuencia de la ayuda con documentos, formularios y comunicaciones con las oficinas."
                        },
                        {
                            "question": "¿Qué documentos debo preparar?",
                            "answer": "Envíanos la lista de la oficina y los documentos que ya tienes. Ayudamos a organizarlos e identificar los elementos que faltan de esa lista."
                        },
                        {
                            "question": "¿Podéis contactar con la oficina?",
                            "answer": "Sí. Contactamos sobre cuestiones organizativas, documentos y estado de solicitudes. Antes del contacto acordamos el consentimiento o la autorización necesarios."
                        },
                        {
                            "question": "¿Nos avisáis cuando caducan los permisos de los trabajadores?",
                            "answer": "Sí. Con el calendario de plazos controlamos cuándo vencen los permisos de trabajo y las tarjetas de residencia y avisamos con antelación, para que haya tiempo de preparar los documentos."
                        },
                        {
                            "question": "¿Cómo funciona el servicio continuo?",
                            "answer": "Acordamos un plan según el número de trabajadores, con un calendario fijo de trabajo y un informe mensual sobre el estado de los documentos de cada persona."
                        },
                        {
                            "question": "¿Cómo se fija el precio para una empresa?",
                            "answer": "El precio depende del número de trabajadores y del alcance de la ayuda. Lo presentamos tras hablar sobre las necesidades de la empresa."
                        },
                        {
                            "question": "¿Trabajáis con empresas fuera de Wrocław?",
                            "answer": "Sí. Apoyamos a distancia a empleadores de toda Polonia. Los documentos se pueden enviar por vía electrónica y, si hace falta, concertamos reuniones con antelación."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Oferta",
            title: "Servicios",
            groups: {
                "individual": {
                    "intro": "Reunimos documentos, rellenamos formularios con los datos proporcionados y contactamos con las oficinas para cuestiones organizativas.",
                    "items": [
                        {
                            "title": "Recopilación de documentos",
                            "description": "Organizamos los documentos proporcionados y los reunimos según la lista de la oficina."
                        },
                        {
                            "title": "Cumplimentación de formularios",
                            "description": "Rellenamos formularios con los datos del cliente y los preparamos para su firma."
                        },
                        {
                            "title": "Contacto con las oficinas",
                            "description": "Contactamos con las oficinas sobre documentos, organización de citas y estado de las solicitudes presentadas."
                        }
                    ]
                },
                "business": {
                    "intro": "Reunimos documentos, rellenamos formularios con los datos proporcionados y contactamos con las oficinas para cuestiones organizativas.",
                    "items": [
                        {
                            "title": "Recopilación de documentos",
                            "description": "Organizamos los documentos proporcionados y los reunimos según la lista de la oficina."
                        },
                        {
                            "title": "Cumplimentación de formularios",
                            "description": "Rellenamos formularios con los datos del cliente y los preparamos para su firma."
                        },
                        {
                            "title": "Contacto con las oficinas",
                            "description": "Contactamos con las oficinas sobre documentos, organización de citas y estado de las solicitudes presentadas."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "Sobre nosotros",
            title: "Conoce al equipo de E&B Partners",
            description: "Combinamos experiencia internacional con un enfoque organizado de los documentos y trámites administrativos.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Benna es profesional del derecho por formación y experiencia. En E&B Partners se ocupa de la parte administrativa de los trámites de los clientes.",
                    "paragraphs": [
                        "Chido Bennadette Hanyani, Benna para sus clientes, cuenta con más de 8 años de experiencia profesional internacional, entre otros en migración, empleo, compliance y asuntos corporativos.",
                        "Ha trabajado en Malasia, Sudáfrica y Polonia, por lo que entiende bien lo que significa empezar a vivir y trabajar en un nuevo país. En E&B Partners ayuda a los clientes a realizar sus trámites con tranquilidad y con un plan claro de los siguientes pasos.",
                        "Tiene un LLB Laws por la University of London y un LLM en Derecho Internacional y Europeo por la Universidad de Wrocław."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Ewelina es profesional del derecho por formación y experiencia. En E&B Partners se ocupa de la parte administrativa de los trámites de los clientes.",
                    "paragraphs": [
                        "Ewelina Bojczuk cuenta con más de 9 años de experiencia apoyando a particulares, emprendedores y empresas en asuntos administrativos, laborales, corporativos y migratorios.",
                        "Conoce bien el sistema administrativo polaco y cómo funcionan las oficinas en la práctica. En E&B Partners ayuda a extranjeros y empresas a organizar sus documentos, las obligaciones del empleador y los procedimientos migratorios.",
                        "Tiene un máster en Derecho por la Universidad de Silesia en Katowice. Trabaja de forma ordenada y precisa, para que los procedimientos complejos sean más fáciles de entender."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "Contacto",
            title: "Cuéntanos qué necesitas resolver.",
            description: "Indícanos el trámite, el plazo señalado por la oficina y los documentos que ya tienes.",
            emailLabel: "E-mail",
            phoneLabel: "Número de contacto",
            openMap: "Abrir mapa",
            form: {
                name: "Nombre y apellidos *",
                phone: "Teléfono",
                email: "E-mail *",
                message: "Mensaje *",
                placeholder: "Cuéntanos brevemente qué ocurrió, qué plazo aplica y qué tipo de apoyo necesitas.",
                requiredError: "Completa los campos obligatorios: nombre, e-mail y mensaje.",
                success: "Tu aplicación de correo debería abrir un mensaje preparado.",
                send: "Enviar",
                subject: "Solicitud de ayuda con trámites E&B Partners",
                bodyName: "Nombre",
                bodyEmail: "Email",
                bodyPhone: "Teléfono",
                bodyPhoneEmpty: "No indicado",
                bodyMessage: "Mensaje",
            },
        },
    },
    sn: {
        ...en,
        header: {
            individual: "Mutengi wega",
            individualShort: "Wega",
            business: "Vane Mabhizinesi",
            businessShort: "Bhizinesi",
            about: "Nezvedu",
            contact: "Taura nesu",
            faq: "FAQ",
            services: "Masevhisi",
            language: "Sarudza mutauro",
        },
        hero: {
            eyebrow: "Rubatsiro nemagwaro ekugara",
            title: "Tinobatsira Vatorwa nemakambani nemagwaro muPoland.",
            body: "Tinounganidza magwaro, tinozadza mafomu nemashoko amunotipa uye tinotaura nemahofisi nezvekuronga mabasa.",
            selectPath: "Sarudza nzira yako",
            meetTeam: "Sangana nechikwata",
            teamEyebrow: "Chikwata cheE&B Partners",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Sarudza nzira yako",
            title: "Support yakagadzirirwa Mamiriro ako",
            selectedPath: "Nzira yawasarudza",
            servicesCta: "Masevhisi",
            faqCta: "Ona Mibvunzo",
            audienceTitles: {
                individual: "Mutengi wega",
                business: "Vane Mabhizinesi",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Mutengi wega",
                    "headline": "Kune Vatorwa vanoda rubatsiro nemagwaro nemafomu.",
                    "description": "Tinounganidza magwaro, tinozadza mafomu nemashoko amunotipa uye tinotaura nemahofisi nezvekuronga mabasa.",
                    "points": [
                        {
                            "title": "Kuunganidza magwaro",
                            "lead": "",
                            "description": "Tinoronga magwaro amunotipa tichiashandisa pamwe nerondedzero inodiwa nehofisi."
                        },
                        {
                            "title": "Kuzadza mafomu",
                            "lead": "",
                            "description": "Tinozadza mafomu nemashoko anopiwa nemutengi toagadzirira kusainwa."
                        },
                        {
                            "title": "Kutaurirana nemahofisi",
                            "lead": "",
                            "description": "Tinotaura nemahofisi pamusoro pemagwaro, kuronga nguva dzekushanya uye mamiriro emaapplication akaendeswa."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Vane Mabhizinesi",
                    "headline": "Kumakambani anoda rubatsiro nemagwaro evashandi vekune dzimwe nyika.",
                    "description": "Tinounganidza magwaro, tinozadza mafomu nemashoko amunotipa uye tinotaura nemahofisi nezvekuronga mabasa.",
                    "points": [
                        {
                            "title": "Kuunganidza magwaro",
                            "lead": "",
                            "description": "Tinoronga magwaro amunotipa tichiashandisa pamwe nerondedzero inodiwa nehofisi."
                        },
                        {
                            "title": "Kuzadza mafomu",
                            "lead": "",
                            "description": "Tinozadza mafomu nemashoko anopiwa nemutengi toagadzirira kusainwa."
                        },
                        {
                            "title": "Kutaurirana nemahofisi",
                            "lead": "",
                            "description": "Tinotaura nemahofisi pamusoro pemagwaro, kuronga nguva dzekushanya uye mamiriro emaapplication akaendeswa."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Mibvunzo inowanzo bvunzwa",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "Munobatsira nei?",
                            "answer": "Tinobatsira kuunganidza magwaro, kuzadza mafomu nekutaurirana nemahofisi. Tiudzei kuti munoda rubatsiro papi pamabasa emahofisi."
                        },
                        {
                            "question": "Ndogadzirira magwaro api?",
                            "answer": "Tumirai rondedzero inodiwa nehofisi nemagwaro amuinawo. Tinobatsira kuaronga nekuona zvisipo parondedzero yacho."
                        },
                        {
                            "question": "Munogona kutaura nehofisi here?",
                            "answer": "Hongu. Tinotaura nezvekuronga mabasa, magwaro nemamiriro emaapplication. Tinotanga tawirirana pamusoro pemvumo inodiwa."
                        },
                        {
                            "question": "Munoshanda muWrocław chete here?",
                            "answer": "Hofisi yedu iri muWrocław, asi tinobatsirawo tiri kure. Magwaro nemibvunzo zvinogona kutumirwa nemagetsi, uye kana musangano uchidiwa, tinourongera nguva isati yasvika."
                        },
                        {
                            "question": "Rubatsiro rwenyu runodhura marii?",
                            "answer": "Mutengo unoenderana nerudzi rwenyaya uye nehukuru hwerubatsiro. Tinokuudza mutengo mushure mekukurukura kwenguva pfupi, tisati tatanga basa."
                        },
                        {
                            "question": "Tinogona kutaura nemitauro ipi?",
                            "answer": "Unogona kutinyorera neChirungu kana nechiPolish. Kana uchinzwisisa zviri nyore nemumwe mutauro, tiudze, uye tichatsvaga nzira yekunzwisisana."
                        },
                        {
                            "question": "Munovimbisa here mhinduro yakanaka kana nguva chaiyo?",
                            "answer": "Kwete. Sarudzo nenguva yekugadzirisa nyaya zvinoenderana nehofisi. Basa redu nderekubatsira kuti magwaro ave akakwana, akarongeka uye aendeswa nenguva."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "Munobatsira makambani nguva dzose here?",
                            "answer": "Hongu. Tinowirirana nekambani yega yega pamusoro pebasa uye kuti rubatsiro rwemagwaro, mafomu nekutaurirana nemahofisi runodiwa kangani."
                        },
                        {
                            "question": "Ndogadzirira magwaro api?",
                            "answer": "Tumirai rondedzero inodiwa nehofisi nemagwaro amuinawo. Tinobatsira kuaronga nekuona zvisipo parondedzero yacho."
                        },
                        {
                            "question": "Munogona kutaura nehofisi here?",
                            "answer": "Hongu. Tinotaura nezvekuronga mabasa, magwaro nemamiriro emaapplication. Tinotanga tawirirana pamusoro pemvumo inodiwa."
                        },
                        {
                            "question": "Munotiyeuchidza here kana mvumo dzevashandi dzava kupera?",
                            "answer": "Hongu. Muchirongwa chemazuva, tinotarisa kuti mvumo dzebasa nemakadhi ekugara zvinopera rini, uye tinokuyeuchidzai nguva isati yasvika, kuti pave nenguva yekugadzirira magwaro."
                        },
                        {
                            "question": "Rubatsiro rwenguva dzose runoshanda sei?",
                            "answer": "Tinobvumirana pahurongwa hunoenderana nehuwandu hwevashandi, nehurongwa hwebasa hwakatsiga uye nemushumo wemwedzi wega wega pamusoro pemagwaro emunhu wega wega."
                        },
                        {
                            "question": "Mutengo wekambani unotarwa sei?",
                            "answer": "Mutengo unoenderana nehuwandu hwevashandi uye nehukuru hwerubatsiro. Tinokuratidzai mushure mekukurukura nezvezvinodiwa nekambani yenyu."
                        },
                        {
                            "question": "Munoshanda nemakambani ari kunze kweWrocław here?",
                            "answer": "Hongu. Tinotsigira vashandirwi munyika yose yePoland tiri kure. Magwaro anogona kutumirwa nemagetsi, uye misangano tinoironga nguva isati yasvika kana ichidiwa."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Offer",
            title: "Masevhisi",
            groups: {
                "individual": {
                    "intro": "Tinounganidza magwaro, tinozadza mafomu nemashoko amunotipa uye tinotaura nemahofisi nezvekuronga mabasa.",
                    "items": [
                        {
                            "title": "Kuunganidza magwaro",
                            "description": "Tinoronga magwaro amunotipa tichiashandisa pamwe nerondedzero inodiwa nehofisi."
                        },
                        {
                            "title": "Kuzadza mafomu",
                            "description": "Tinozadza mafomu nemashoko anopiwa nemutengi toagadzirira kusainwa."
                        },
                        {
                            "title": "Kutaurirana nemahofisi",
                            "description": "Tinotaura nemahofisi pamusoro pemagwaro, kuronga nguva dzekushanya uye mamiriro emaapplication akaendeswa."
                        }
                    ]
                },
                "business": {
                    "intro": "Tinounganidza magwaro, tinozadza mafomu nemashoko amunotipa uye tinotaura nemahofisi nezvekuronga mabasa.",
                    "items": [
                        {
                            "title": "Kuunganidza magwaro",
                            "description": "Tinoronga magwaro amunotipa tichiashandisa pamwe nerondedzero inodiwa nehofisi."
                        },
                        {
                            "title": "Kuzadza mafomu",
                            "description": "Tinozadza mafomu nemashoko anopiwa nemutengi toagadzirira kusainwa."
                        },
                        {
                            "title": "Kutaurirana nemahofisi",
                            "description": "Tinotaura nemahofisi pamusoro pemagwaro, kuronga nguva dzekushanya uye mamiriro emaapplication akaendeswa."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "Nezvedu",
            title: "Sangana nechikwata cheE&B Partners",
            description: "Tinosanganisa ruzivo rwekushanda munyika dzakasiyana nekurongeka kwemagwaro nemabasa emahofisi.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Benna inyanzvi yezvemitemo nekudzidza uye neruzivo rwebasa. MuE&B Partners anotarisira divi remahofisi renyaya dzevatengi.",
                    "paragraphs": [
                        "Chido Bennadette Hanyani, anozivikanwa nevatengi vake seBenna, ane makore anopfuura 8 eruzivo rwebasa munyika dzakasiyana, kusanganisira nyaya dzekufamba kwevanhu, mabasa, compliance nemakambani.",
                        "Akashanda kuMalaysia, South Africa nePoland, saka anonzwisisa zvazvinoreva kutanga hupenyu nebasa munyika itsva. MuE&B Partners anobatsira vatengi kupedza magwaro nemutsindo, vaine hurongwa hwakajeka hwematanho anotevera.",
                        "Ane LLB Laws kubva kuUniversity of London uye LLM in International and European Law kubva kuUniversity of Wroclaw."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Ewelina inyanzvi yezvemitemo nekudzidza uye neruzivo rwebasa. MuE&B Partners anotarisira divi remahofisi renyaya dzevatengi.",
                    "paragraphs": [
                        "Ewelina Bojczuk ane makore anopfuura 9 eruzivo rwekutsigira vanhu, vanoita mabhizimusi nemakambani munyaya dzemahofisi, dzemabasa, dzemakambani nedzekufamba kwevanhu.",
                        "Anoziva zvakanaka masisitimu emahofisi ePoland uye mashandiro awo. MuE&B Partners anobatsira vanhu vekunze nemakambani kuronga magwaro, mabasa evashandirwi nemaitiro ekugara munyika.",
                        "Ane Master's degree in Law kubva kuUniversity of Silesia in Katowice. Anoshanda zvakarongeka uye nemazvo, kuti maitiro akaoma ave nyore kunzwisisa."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "Contact",
            title: "Tiudze zvaunoda kugadzirisa.",
            description: "Tiudzei basa rehofisi ramunoda, zuva rakatarwa nehofisi nemagwaro amuinawo.",
            emailLabel: "E-mail",
            phoneLabel: "Nhamba yekufonera",
            openMap: "Vhura map",
            form: {
                name: "Zita nesurname *",
                phone: "Phone",
                email: "E-mail *",
                message: "Message *",
                placeholder: "Nyora muchidimbu zvakaitika, deadline iripo uye support yaunoda.",
                requiredError: "Ndapota zadza fields dzinodiwa: zita, e-mail ne message.",
                success: "E-mail app yako inofanira kuvhura message yakagadzirirwa.",
                send: "Send",
                subject: "Chikumbiro cherubatsiro nemagwaro E&B Partners",
                bodyName: "Name",
                bodyEmail: "Email",
                bodyPhone: "Phone",
                bodyPhoneEmpty: "Not provided",
                bodyMessage: "Message",
            },
        },
    },
    tr: {
        ...en,
        header: {
            individual: "Bireysel müşteri",
            individualShort: "Bireysel",
            business: "Kurumsal müşteri",
            businessShort: "Kurumsal",
            about: "Hakkımızda",
            contact: "İletişime geç",
            faq: "FAQ",
            services: "Hizmetler",
            language: "Dil seç",
        },
        hero: {
            eyebrow: "Oturum evrakları için destek",
            title: "Yabancıların ve şirketlerin Polonya’daki evrak işlemlerine yardımcı oluyoruz.",
            body: "Belgeleri topluyor, sağladığınız bilgilerle formları dolduruyor ve organizasyon konularında kurumlarla iletişim kuruyoruz.",
            selectPath: "Yolunu seç",
            meetTeam: "Ekibi tanı",
            teamEyebrow: "E&B Partners ekibi",
            coFounder: "Co-Founder",
        },
        process: {
            eyebrow: "Yolunu seç",
            title: "Durumuna göre uyarlanmış destek",
            selectedPath: "Seçilen yol",
            servicesCta: "Hizmetler",
            faqCta: "FAQ'i gör",
            audienceTitles: {
                individual: "Bireysel müşteri",
                business: "Kurumsal müşteri",
            },
            groups: {
                "individual": {
                    "key": "individual",
                    "title": "Bireysel müşteri",
                    "headline": "Belge ve formlar için yardıma ihtiyaç duyan yabancılar için.",
                    "description": "Belgeleri topluyor, sağladığınız bilgilerle formları dolduruyor ve organizasyon konularında kurumlarla iletişim kuruyoruz.",
                    "points": [
                        {
                            "title": "Belgelerin toplanması",
                            "lead": "",
                            "description": "Sağlanan belgeleri düzenliyor ve kurumun listesindeki belgelere göre topluyoruz."
                        },
                        {
                            "title": "Formların doldurulması",
                            "lead": "",
                            "description": "Müşterinin verdiği bilgilerle formları dolduruyor ve imzaya hazırlıyoruz."
                        },
                        {
                            "title": "Kurumlarla iletişim",
                            "lead": "",
                            "description": "Belgeler, randevu düzenlemeleri ve sunulan başvuruların durumu hakkında kurumlarla iletişim kuruyoruz."
                        }
                    ]
                },
                "business": {
                    "key": "business",
                    "title": "Kurumsal müşteri",
                    "headline": "Yabancı çalışanların evrakları için yardıma ihtiyaç duyan şirketler için.",
                    "description": "Belgeleri topluyor, sağladığınız bilgilerle formları dolduruyor ve organizasyon konularında kurumlarla iletişim kuruyoruz.",
                    "points": [
                        {
                            "title": "Belgelerin toplanması",
                            "lead": "",
                            "description": "Sağlanan belgeleri düzenliyor ve kurumun listesindeki belgelere göre topluyoruz."
                        },
                        {
                            "title": "Formların doldurulması",
                            "lead": "",
                            "description": "Müşterinin verdiği bilgilerle formları dolduruyor ve imzaya hazırlıyoruz."
                        },
                        {
                            "title": "Kurumlarla iletişim",
                            "lead": "",
                            "description": "Belgeler, randevu düzenlemeleri ve sunulan başvuruların durumu hakkında kurumlarla iletişim kuruyoruz."
                        }
                    ]
                }
            },
        },
        faq: {
            eyebrow: "FAQ",
            title: "Sık sorulan sorular",
            groups: {
                "individual": {
                    "items": [
                        {
                            "question": "Hangi konularda yardımcı oluyorsunuz?",
                            "answer": "Belgeleri toplama, formları doldurma ve kurumlarla iletişim kurma konusunda yardımcı oluyoruz. Hangi idari işlem için yardıma ihtiyacınız olduğunu belirtin."
                        },
                        {
                            "question": "Hangi belgeleri hazırlamalıyım?",
                            "answer": "Kurumun belge listesini ve mevcut belgelerinizi gönderin. Bunları düzenlemeye ve listedeki eksikleri belirlemeye yardımcı oluyoruz."
                        },
                        {
                            "question": "Kurumla iletişime geçebilir misiniz?",
                            "answer": "Evet. Organizasyon, belgeler ve başvuru durumu hakkında iletişim kuruyoruz. Öncesinde gerekli izin veya yetkilendirmeyi belirliyoruz."
                        },
                        {
                            "question": "Sadece Wrocław'da mı çalışıyorsunuz?",
                            "answer": "Ofisimiz Wrocław'da, ancak uzaktan da yardımcı oluyoruz. Belgeler ve sorular elektronik olarak gönderilebilir; bir görüşme gerekirse önceden randevu ayarlıyoruz."
                        },
                        {
                            "question": "Yardımınızın ücreti ne kadar?",
                            "answer": "Ücret, işlemin türüne ve yardımın kapsamına bağlıdır. Kısa bir görüşmeden sonra, çalışmaya başlamadan önce fiyatı bildiriyoruz."
                        },
                        {
                            "question": "Hangi dillerde konuşabiliriz?",
                            "answer": "Bize İngilizce veya Lehçe yazabilirsiniz. Başka bir dil sizin için daha kolaysa bize bildirin, anlaşmanın bir yolunu bulalım."
                        },
                        {
                            "question": "Olumlu bir karar veya belirli bir süre garanti ediyor musunuz?",
                            "answer": "Hayır. Karar ve işlem süresi kuruma bağlıdır. Bizim görevimiz, belgelerin eksiksiz, düzenli ve zamanında teslim edilmesine yardımcı olmaktır."
                        }
                    ]
                },
                "business": {
                    "items": [
                        {
                            "question": "Şirketlere düzenli destek veriyor musunuz?",
                            "answer": "Evet. Belge, form ve kurumlarla iletişim desteğinin kapsamını ve sıklığını her şirketle ayrı ayrı belirliyoruz."
                        },
                        {
                            "question": "Hangi belgeleri hazırlamalıyım?",
                            "answer": "Kurumun belge listesini ve mevcut belgelerinizi gönderin. Bunları düzenlemeye ve listedeki eksikleri belirlemeye yardımcı oluyoruz."
                        },
                        {
                            "question": "Kurumla iletişime geçebilir misiniz?",
                            "answer": "Evet. Organizasyon, belgeler ve başvuru durumu hakkında iletişim kuruyoruz. Öncesinde gerekli izin veya yetkilendirmeyi belirliyoruz."
                        },
                        {
                            "question": "Çalışanların izinlerinin süresi dolmak üzereyken hatırlatıyor musunuz?",
                            "answer": "Evet. Süre takvimi kapsamında çalışma izinlerinin ve oturma kartlarının ne zaman sona erdiğini takip ediyor ve belgeleri hazırlamaya zaman kalması için önceden hatırlatıyoruz."
                        },
                        {
                            "question": "Sürekli hizmet nasıl işliyor?",
                            "answer": "Çalışan sayısına uygun, sabit bir iş takvimi ve her kişinin belgelerinin durumunu gösteren aylık bir rapor içeren bir plan üzerinde anlaşıyoruz."
                        },
                        {
                            "question": "Şirketler için fiyat nasıl belirleniyor?",
                            "answer": "Fiyat, çalışan sayısına ve yardımın kapsamına bağlıdır. Şirketinizin ihtiyaçlarını konuştuktan sonra fiyatı sunuyoruz."
                        },
                        {
                            "question": "Wrocław dışındaki şirketlerle de çalışıyor musunuz?",
                            "answer": "Evet. Polonya'nın her yerindeki işverenlere uzaktan destek veriyoruz. Belgeler elektronik olarak gönderilebilir; gerektiğinde görüşmeleri önceden ayarlıyoruz."
                        }
                    ]
                }
            },
        },
        services: {
            eyebrow: "Teklif",
            title: "Hizmetler",
            groups: {
                "individual": {
                    "intro": "Belgeleri topluyor, sağladığınız bilgilerle formları dolduruyor ve organizasyon konularında kurumlarla iletişim kuruyoruz.",
                    "items": [
                        {
                            "title": "Belgelerin toplanması",
                            "description": "Sağlanan belgeleri düzenliyor ve kurumun listesindeki belgelere göre topluyoruz."
                        },
                        {
                            "title": "Formların doldurulması",
                            "description": "Müşterinin verdiği bilgilerle formları dolduruyor ve imzaya hazırlıyoruz."
                        },
                        {
                            "title": "Kurumlarla iletişim",
                            "description": "Belgeler, randevu düzenlemeleri ve sunulan başvuruların durumu hakkında kurumlarla iletişim kuruyoruz."
                        }
                    ]
                },
                "business": {
                    "intro": "Belgeleri topluyor, sağladığınız bilgilerle formları dolduruyor ve organizasyon konularında kurumlarla iletişim kuruyoruz.",
                    "items": [
                        {
                            "title": "Belgelerin toplanması",
                            "description": "Sağlanan belgeleri düzenliyor ve kurumun listesindeki belgelere göre topluyoruz."
                        },
                        {
                            "title": "Formların doldurulması",
                            "description": "Müşterinin verdiği bilgilerle formları dolduruyor ve imzaya hazırlıyoruz."
                        },
                        {
                            "title": "Kurumlarla iletişim",
                            "description": "Belgeler, randevu düzenlemeleri ve sunulan başvuruların durumu hakkında kurumlarla iletişim kuruyoruz."
                        }
                    ]
                }
            },
        },
        about: {
            eyebrow: "Hakkımızda",
            title: "E&B Partners ekibiyle tanışın",
            description: "Uluslararası deneyimi, belgelere ve idari evrak işlemlerine düzenli bir yaklaşımla birleştiriyoruz.",
            coFounder: "Co-Founder",
            members: [
                {
                    "name": "Chido Bennadette Hanyani",
                    "shortName": "Benna",
                    "highlight": "Benna, eğitimi ve mesleki deneyimiyle bir hukuk profesyonelidir. E&B Partners'ta müşterilerin işlemlerinin idari tarafıyla ilgilenir.",
                    "paragraphs": [
                        "Müşterilerinin Benna olarak tanıdığı Chido Bennadette Hanyani, göç, istihdam, compliance ve şirket işleri dahil olmak üzere 8 yılı aşkın uluslararası mesleki deneyime sahiptir.",
                        "Malezya, Güney Afrika ve Polonya'da çalışmış olduğundan yeni bir ülkede hayata ve işe başlamanın ne demek olduğunu iyi bilir. E&B Partners'ta müşterilerin işlemleri sakin bir şekilde ve sonraki adımların net bir planıyla tamamlamasına yardımcı olur.",
                        "University of London'dan LLB Laws ve Wrocław Üniversitesi'nden Uluslararası ve Avrupa Hukuku alanında LLM derecesine sahiptir."
                    ]
                },
                {
                    "name": "Ewelina Bojczuk",
                    "shortName": "Ewelina",
                    "highlight": "Ewelina, eğitimi ve mesleki deneyimiyle bir hukuk profesyonelidir. E&B Partners'ta müşterilerin işlemlerinin idari tarafıyla ilgilenir.",
                    "paragraphs": [
                        "Ewelina Bojczuk, bireyleri, girişimcileri ve şirketleri idari, çalışma, şirket ve göçle ilgili konularda destekleme alanında 9 yılı aşkın deneyime sahiptir.",
                        "Polonya idari sistemini ve kurumların pratikte nasıl çalıştığını iyi bilir. E&B Partners'ta yabancıların ve şirketlerin belgelerini, işveren yükümlülüklerini ve göç prosedürlerini düzenlemelerine yardımcı olur.",
                        "Katowice'deki Silezya Üniversitesi'nden Hukuk alanında yüksek lisans derecesine sahiptir. Karmaşık prosedürlerin daha kolay anlaşılması için düzenli ve titiz çalışır."
                    ]
                }
            ],
        },
        contact: {
            eyebrow: "İletişim",
            title: "Çözmeniz gereken konuyu bize anlatın.",
            description: "İşlemi, kurumun belirttiği son tarihi ve elinizdeki belgeleri bize bildirin.",
            emailLabel: "E-mail",
            phoneLabel: "İletişim numarası",
            openMap: "Haritayı aç",
            form: {
                name: "Ad ve soyad *",
                phone: "Telefon",
                email: "E-mail *",
                message: "Mesaj *",
                placeholder: "Ne olduğunu, hangi son tarihin geçerli olduğunu ve ne tür desteğe ihtiyacınız olduğunu kısaca yazın.",
                requiredError: "Lütfen zorunlu alanları doldurun: ad, e-mail ve mesaj.",
                success: "E-posta uygulamanız hazırlanmış bir mesajla açılmalıdır.",
                send: "Gönder",
                subject: "E&B Partners evrak desteği talebi",
                bodyName: "Ad",
                bodyEmail: "Email",
                bodyPhone: "Telefon",
                bodyPhoneEmpty: "Belirtilmedi",
                bodyMessage: "Mesaj",
            },
        },
    },
};
export function getSiteCopy(locale: Locale) {
    return siteCopy[locale] ?? siteCopy[defaultLocale];
}
