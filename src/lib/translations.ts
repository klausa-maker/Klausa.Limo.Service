// Translation dictionaries for the Klausa Limo Service site.
// Languages: English (default), Serbian (Latin), Russian.
// Style rule: NO em dashes anywhere in user-visible text.
//
// Titles that need a gold-italic accent use [bracket] templates.
// Example: "Arrive in [Style.]" renders as: Arrive in <span gold italic>Style.</span>

export type Language = "en" | "sr" | "ru";

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "sr", label: "SR", flag: "🇷🇸" },
  { code: "ru", label: "RU", flag: "🇷🇺" },
];

export const DEFAULT_LANGUAGE: Language = "en";

export const translations = {
  en: {
    meta: {
      title: "Klausa Limo Service. Premium Chauffeur in Belgrade",
      description:
        "A discreet, 24-hour chauffeur service in Belgrade. For arrivals that matter, business that doesn't wait, and evenings worth remembering.",
    },
    nav: {
      services: "Services",
      fleet: "Fleet",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
      demo: "Demo",
      toggleMenu: "Toggle menu",
    },
    hero: {
      sideLeft: "Belgrade · Est. 2003",
      chauffeurNo: "Chauffeur No. 1",
      pill: "Premium Chauffeur · Belgrade",
      title: "Arrive in [Style.]",
      subtitle:
        "A discreet, 24-hour chauffeur service in Belgrade, for arrivals that matter, business that doesn't wait, and evenings worth remembering.",
      reserveCta: "Reserve a Chauffeur",
      ourServices: "Our Services",
      scroll: "Scroll",
      heroAlt: "White BMW 5 Series in Belgrade at night",
    },
    whyUs: {
      eyebrow: "Why Choose Us",
      title: "A Standard, [Quietly] Kept.",
      items: [
        { title: "Over 20 Years of Experience", desc: "A trusted name in Belgrade since the early 2000s." },
        { title: "Professional Drivers", desc: "Discreet, multilingual, and always punctual." },
        { title: "24/7 Availability", desc: "Reachable any time, any day of the year." },
        { title: "No Hidden Fees", desc: "Transparent pricing, no surprises at the end." },
      ],
    },
    services: {
      eyebrow: "Our Services",
      title: "Crafted for every [occasion.]",
      lede:
        "Whether arriving from abroad, closing a deal, or marking a once-in-a-lifetime evening, the same composed, attentive service.",
      items: [
        { title: "Airport Transfer", desc: "Reliable, on-time pickups and drop-offs at Nikola Tesla Airport and beyond." },
        { title: "Corporate Travel", desc: "Executive transport for meetings, conferences, and business roadshows." },
        { title: "Special Events", desc: "Weddings, anniversaries, and VIP occasions deserving of a grand entrance." },
        { title: "City Tours", desc: "Discover Belgrade in comfort with a knowledgeable local chauffeur." },
        { title: "Point to Point Ride", desc: "A direct transfer from one address to another, in the city or beyond." },
      ],
    },
    fleet: {
      eyebrow: "The Fleet",
      title: "A vehicle for [every] journey.",
      subtitle:
        "Each car is meticulously maintained and presented in showroom condition, driven by chauffeurs trained, not assigned.",
      flagshipTag: "Flagship",
      upTo: "Up to {n} passengers",
      items: [
        { name: "BMW 5 Series", desc: "Flagship executive sedan. The flagship sedan, used for our most important arrivals." },
        { name: "Audi A6", desc: "Refined business class" },
        { name: "Mercedes V-Class", desc: "Luxury minivan for groups" },
        { name: "Škoda Superb", desc: "Comfortable everyday class" },
      ],
    },
    rates: {
      eyebrow: "Indicative Rates",
      title: "[Transparent], to the kilometre.",
      subtitle:
        "Starting prices in EUR per vehicle, no hidden fees. Final quote reflects schedule, vehicle class, and party size.",
      disclaimer:
        "Rates are starting prices per vehicle and may vary by vehicle class, schedule, waiting time, and number of passengers. Contact us for an exact quote.",
      cta: "Request a Custom Quote",
      items: [
        { name: "Airport Transfer", price: "€35" },
        { name: "Per Hour", sub: "min. 3 hours", price: "€30", unit: "/hour" },
        { name: "Car Day", sub: "incl. 200 km & 10h", price: "€200" },
        { name: "Half Car Day", sub: "incl. 100 km & 6h", price: "€170" },
        { name: "Business Trip", price: "€1.20", unit: "/km" },
        { name: "Waiting Time", sub: "outside Belgrade", price: "€10", unit: "/hour" },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Moments of [excellence.]",
      altPrefix: "Gallery",
    },
    trustedBy: {
      eyebrow: "Trusted Across Belgrade",
      items: ["Luxury Hotels", "Corporate Travel", "Logistics Partners", "Diplomatic & Government"],
    },
    quote: {
      eyebrow: "Reservation",
      title: "Reserve [your] chauffeur.",
      subtitle: "Tell us about your trip. We'll respond within the hour, every hour.",
      send: "Send Inquiry",
      orCall: "Or call",
      datePlaceholder: "DD / MM / YYYY",
      fields: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        pax: "Passengers",
        from: "Pickup",
        to: "Destination",
        date: "Date",
      },
      receivedTitle: "Inquiry Received",
      receivedBody: "Thank you. We'll get back to you shortly to confirm your reservation.",
      sendAnother: "Send another inquiry",
    },
    footer: {
      tagline:
        "A discreet chauffeur service in Belgrade. Owned and driven by Saša Klausa, with more than thirty years behind the wheel.",
      contact: "Contact",
      follow: "Follow",
      location: "Belgrade, Serbia",
      socialAria: "Social link",
      copyright: "© 2026 Klausa Limo Service",
    },
    notFound: {
      title: "Page not found",
      body: "The page you're looking for doesn't exist or has been moved.",
      goHome: "Go home",
    },
    errorPage: {
      title: "This page didn't load",
      body: "Something went wrong on our end. You can try refreshing or head back home.",
      tryAgain: "Try again",
      goHome: "Go home",
    },
    languageSwitcher: { label: "Language" },
  },

  sr: {
    meta: {
      title: "Klausa Limo Service. Premium šofer u Beogradu",
      description:
        "Diskretan šofer servis u Beogradu, 24 sata dnevno. Za dolaske koji znače, poslove koji ne čekaju, i večeri vredne sećanja.",
    },
    nav: {
      services: "Usluge",
      fleet: "Vozni park",
      gallery: "Galerija",
      contact: "Kontakt",
      bookNow: "Rezerviši",
      demo: "Demo",
      toggleMenu: "Otvori meni",
    },
    hero: {
      sideLeft: "Beograd · Od 2003.",
      chauffeurNo: "Šofer No. 1",
      pill: "Premium šofer · Beograd",
      title: "Stignite sa [stilom.]",
      subtitle:
        "Diskretan šofer servis u Beogradu, 24 sata dnevno, za dolaske koji znače, poslove koji ne čekaju, i večeri vredne sećanja.",
      reserveCta: "Rezerviši šofera",
      ourServices: "Naše usluge",
      scroll: "Skroluj",
      heroAlt: "Beli BMW serije 5 u Beogradu noću",
    },
    whyUs: {
      eyebrow: "Zašto baš mi",
      title: "Standard, [tiho] čuvan.",
      items: [
        { title: "Preko 20 godina iskustva", desc: "Pouzdano ime u Beogradu od ranih 2000-ih." },
        { title: "Profesionalni vozači", desc: "Diskretni, govore više jezika i uvek tačni." },
        { title: "Dostupnost 24/7", desc: "Dostupni u svako doba, svakog dana u godini." },
        { title: "Bez skrivenih troškova", desc: "Transparentne cene, bez iznenađenja na kraju." },
      ],
    },
    services: {
      eyebrow: "Naše usluge",
      title: "Stvoreno za svaku [priliku.]",
      lede:
        "Bilo da stižete iz inostranstva, zatvarate posao, ili obeležavate veče za pamćenje, ista pribrana, pažljiva usluga.",
      items: [
        { title: "Aerodromski transfer", desc: "Pouzdano i tačno preuzimanje i prevoz do aerodroma Nikola Tesla i šire." },
        { title: "Korporativna putovanja", desc: "Egzekutivni prevoz za sastanke, konferencije i poslovne ture." },
        { title: "Posebne prilike", desc: "Venčanja, godišnjice i VIP događaji vredni velikog ulaska." },
        { title: "Razgledanje grada", desc: "Otkrijte Beograd udobno, uz lokalnog vozača koji poznaje grad." },
        { title: "Vožnja od tačke do tačke", desc: "Direktan prevoz sa jedne adrese na drugu, u gradu ili šire." },
      ],
    },
    fleet: {
      eyebrow: "Naš vozni park",
      title: "Vozilo za svako [putovanje.]",
      subtitle:
        "Svaki automobil je pažljivo održavan i izgleda kao iz salona, vozi ga školovan šofer, ne dodeljen.",
      flagshipTag: "Predvodnik",
      upTo: "Do {n} putnika",
      items: [
        { name: "BMW serija 5", desc: "Vrhunska poslovna limuzina. Predvodnik flote, za naše najvažnije dolaske." },
        { name: "Audi A6", desc: "Profinjena poslovna klasa" },
        { name: "Mercedes V-Class", desc: "Luksuzni minivan za grupe" },
        { name: "Škoda Superb", desc: "Udobna svakodnevna klasa" },
      ],
    },
    rates: {
      eyebrow: "Indikativne cene",
      title: "[Transparentno], do kilometra.",
      subtitle:
        "Početne cene u EUR po vozilu, bez skrivenih troškova. Konačna ponuda zavisi od rasporeda, klase vozila i broja putnika.",
      disclaimer:
        "Cene su početne po vozilu i mogu se razlikovati u zavisnosti od klase vozila, rasporeda, vremena čekanja i broja putnika. Kontaktirajte nas za tačnu ponudu.",
      cta: "Zatraži ponudu",
      items: [
        { name: "Aerodromski transfer", price: "€35" },
        { name: "Po satu", sub: "min. 3 sata", price: "€30", unit: "/sat" },
        { name: "Ceo dan", sub: "uklj. 200 km i 10h", price: "€200" },
        { name: "Pola dana", sub: "uklj. 100 km i 6h", price: "€170" },
        { name: "Poslovni put", price: "€1.20", unit: "/km" },
        { name: "Vreme čekanja", sub: "van Beograda", price: "€10", unit: "/sat" },
      ],
    },
    gallery: {
      eyebrow: "Galerija",
      title: "Trenuci [izvrsnosti.]",
      altPrefix: "Galerija",
    },
    trustedBy: {
      eyebrow: "Veruju nam širom Beograda",
      items: ["Luksuzni hoteli", "Korporativna putovanja", "Logistički partneri", "Diplomatija i državne institucije"],
    },
    quote: {
      eyebrow: "Rezervacija",
      title: "Rezerviši [svog] šofera.",
      subtitle: "Recite nam o putovanju. Javljamo se u roku od sata, svakog sata.",
      send: "Pošalji upit",
      orCall: "Ili pozovi",
      datePlaceholder: "DD / MM / GGGG",
      fields: {
        name: "Ime",
        email: "Email",
        phone: "Telefon",
        pax: "Broj putnika",
        from: "Mesto polaska",
        to: "Destinacija",
        date: "Datum",
      },
      receivedTitle: "Upit primljen",
      receivedBody: "Hvala vam. Javićemo vam se uskoro da potvrdimo rezervaciju.",
      sendAnother: "Pošalji još jedan upit",
    },
    footer: {
      tagline:
        "Diskretan šofer servis u Beogradu. U vlasništvu i pod upravom Saše Klause, preko trideset godina iza volana.",
      contact: "Kontakt",
      follow: "Pratite nas",
      location: "Beograd, Srbija",
      socialAria: "Društvena mreža",
      copyright: "© 2026 Klausa Limo Service",
    },
    notFound: {
      title: "Stranica nije pronađena",
      body: "Stranica koju tražite ne postoji ili je premeštena.",
      goHome: "Početna",
    },
    errorPage: {
      title: "Stranica se nije učitala",
      body: "Nešto je pošlo po zlu kod nas. Pokušajte ponovo ili se vratite na početnu.",
      tryAgain: "Pokušaj ponovo",
      goHome: "Početna",
    },
    languageSwitcher: { label: "Jezik" },
  },

  ru: {
    meta: {
      title: "Klausa Limo Service. Премиум-шофёр в Белграде",
      description:
        "Деликатный шофёр-сервис в Белграде, круглосуточно. Для прибытий, которые важны, дел, которые не ждут, и вечеров, достойных памяти.",
    },
    nav: {
      services: "Услуги",
      fleet: "Автопарк",
      gallery: "Галерея",
      contact: "Контакты",
      bookNow: "Заказать",
      demo: "Демо",
      toggleMenu: "Открыть меню",
    },
    hero: {
      sideLeft: "Белград · С 2003 года",
      chauffeurNo: "Шофёр No. 1",
      pill: "Премиум-шофёр · Белград",
      title: "Прибывайте [со стилем.]",
      subtitle:
        "Деликатный шофёр-сервис в Белграде, круглосуточно, для прибытий, которые важны, дел, которые не ждут, и вечеров, достойных памяти.",
      reserveCta: "Заказать шофёра",
      ourServices: "Наши услуги",
      scroll: "Прокрутите",
      heroAlt: "Белый BMW 5 серии в ночном Белграде",
    },
    whyUs: {
      eyebrow: "Почему мы",
      title: "Стандарт, [тихо] сохранён.",
      items: [
        { title: "Более 20 лет опыта", desc: "Надёжное имя в Белграде с начала 2000-х." },
        { title: "Профессиональные водители", desc: "Деликатные, говорят на нескольких языках и всегда пунктуальны." },
        { title: "Доступность 24/7", desc: "На связи в любое время, в любой день года." },
        { title: "Без скрытых платежей", desc: "Прозрачные цены, никаких сюрпризов в конце." },
      ],
    },
    services: {
      eyebrow: "Наши услуги",
      title: "Создано для каждого [случая.]",
      lede:
        "Прилетели из-за границы, заключаете сделку или отмечаете незабываемый вечер, тот же спокойный, внимательный сервис.",
      items: [
        { title: "Трансфер в аэропорт", desc: "Надёжная и пунктуальная подача и встреча в аэропорту Никола Тесла и не только." },
        { title: "Корпоративные поездки", desc: "Представительский транспорт для встреч, конференций и бизнес-туров." },
        { title: "Особые события", desc: "Свадьбы, юбилеи и VIP-мероприятия, достойные эффектного появления." },
        { title: "Экскурсии по городу", desc: "Откройте Белград с комфортом и знающим местным водителем." },
        { title: "Поездка от точки до точки", desc: "Прямой трансфер с одного адреса на другой, в городе и за его пределами." },
      ],
    },
    fleet: {
      eyebrow: "Наш автопарк",
      title: "Машина для каждой [поездки.]",
      subtitle:
        "Каждый автомобиль тщательно обслуживается и выглядит как из салона, за рулём обученный шофёр, не назначенный.",
      flagshipTag: "Флагман",
      upTo: "До {n} пассажиров",
      items: [
        { name: "BMW 5 серии", desc: "Флагманский представительский седан. Флагман автопарка, для самых важных прибытий." },
        { name: "Audi A6", desc: "Утончённый бизнес-класс" },
        { name: "Mercedes V-Class", desc: "Люксовый минивэн для группы" },
        { name: "Škoda Superb", desc: "Удобный повседневный класс" },
      ],
    },
    rates: {
      eyebrow: "Ориентировочные тарифы",
      title: "[Прозрачно], за километр.",
      subtitle:
        "Стартовые цены в EUR за автомобиль, без скрытых платежей. Окончательная стоимость зависит от расписания, класса машины и числа пассажиров.",
      disclaimer:
        "Указаны стартовые цены за автомобиль; они могут меняться в зависимости от класса машины, расписания, времени ожидания и числа пассажиров. Свяжитесь с нами для точного расчёта.",
      cta: "Запросить расчёт",
      items: [
        { name: "Трансфер в аэропорт", price: "€35" },
        { name: "Почасовая", sub: "мин. 3 часа", price: "€30", unit: "/час" },
        { name: "День аренды", sub: "вкл. 200 км и 10 ч", price: "€200" },
        { name: "Полдня аренды", sub: "вкл. 100 км и 6 ч", price: "€170" },
        { name: "Деловая поездка", price: "€1.20", unit: "/км" },
        { name: "Время ожидания", sub: "вне Белграда", price: "€10", unit: "/час" },
      ],
    },
    gallery: {
      eyebrow: "Галерея",
      title: "Моменты [совершенства.]",
      altPrefix: "Галерея",
    },
    trustedBy: {
      eyebrow: "Нам доверяют в Белграде",
      items: ["Люксовые отели", "Корпоративные поездки", "Логистические партнёры", "Дипломатия и госструктуры"],
    },
    quote: {
      eyebrow: "Бронирование",
      title: "Закажите [своего] шофёра.",
      subtitle: "Расскажите о поездке. Ответим в течение часа, каждый час.",
      send: "Отправить заявку",
      orCall: "Или позвоните",
      datePlaceholder: "ДД / ММ / ГГГГ",
      fields: {
        name: "Имя",
        email: "Email",
        phone: "Телефон",
        pax: "Пассажиры",
        from: "Подача",
        to: "Направление",
        date: "Дата",
      },
      receivedTitle: "Заявка получена",
      receivedBody: "Спасибо. Мы скоро свяжемся с вами, чтобы подтвердить бронирование.",
      sendAnother: "Отправить ещё одну заявку",
    },
    footer: {
      tagline:
        "Деликатный шофёр-сервис в Белграде. Владелец и руководитель Саша Клауса, более тридцати лет за рулём.",
      contact: "Контакты",
      follow: "Соцсети",
      location: "Белград, Сербия",
      socialAria: "Соцсеть",
      copyright: "© 2026 Klausa Limo Service",
    },
    notFound: {
      title: "Страница не найдена",
      body: "Страница, которую вы ищете, не существует или была перемещена.",
      goHome: "На главную",
    },
    errorPage: {
      title: "Страница не загрузилась",
      body: "Что-то пошло не так. Попробуйте обновить или вернуться на главную.",
      tryAgain: "Повторить",
      goHome: "На главную",
    },
    languageSwitcher: { label: "Язык" },
  },
} as const;

export type TranslationDict = (typeof translations)["en"];
