export const WHATSAPP_NUMBER = "10000000000"; // TODO: заменить на реальный номер WhatsApp
export const WHATSAPP_TEXT = encodeURIComponent(
  "Здравствуйте! Хочу получить консультацию по иммиграционным программам Vertex Consulting Services."
);
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

export const LOGO_URL = "https://codeflowapp.ru/vertex/logo.jpg";
export const HERO_IMAGE_URL = "https://codeflowapp.ru/vertex/sha.jpg";

export const NAV_LINKS = [
  { href: "#home", label: "Главная" },
  { href: "#about", label: "О компании" },
  { href: "#services", label: "Услуги" },
  { href: "#countries", label: "Страны" },
  { href: "#why-us", label: "Почему мы" },
  { href: "#process", label: "Этапы работы" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacts", label: "Контакты" },
];

export type Country = {
  name: string;
  flag: string;
};

export const COUNTRIES: Country[] = [
  { name: "США", flag: "🇺🇸" },
  { name: "Великобритания", flag: "🇬🇧" },
  { name: "Германия", flag: "🇩🇪" },
  { name: "Франция", flag: "🇫🇷" },
  { name: "Италия", flag: "🇮🇹" },
  { name: "Норвегия", flag: "🇳🇴" },
  { name: "Нидерланды", flag: "🇳🇱" },
  { name: "Бельгия", flag: "🇧🇪" },
  { name: "Швеция", flag: "🇸🇪" },
  { name: "Литва", flag: "🇱🇹" },
  { name: "Латвия", flag: "🇱🇻" },
];

export type ServiceCategory = {
  title: string;
  items: string[];
};

export type ServiceCountry = {
  key: string;
  name: string;
  flag: string;
  categories: ServiceCategory[];
  note?: string;
};

export const SERVICES: ServiceCountry[] = [
  {
    key: "us",
    name: "США",
    flag: "🇺🇸",
    categories: [
      {
        title: "Рабочие визы",
        items: [
          "O-1 — для специалистов с выдающимися способностями",
          "H-1B — для квалифицированных специалистов",
          "H-2A — сезонные сельскохозяйственные работы",
          "H-2B — сезонная несельскохозяйственная работа",
          "L-1 — перевод внутри международной компании",
          "P — для спортсменов и артистов",
          "R-1 — для религиозных работников",
          "TN — для граждан Канады и Мексики (при наличии права)",
        ],
      },
      {
        title: "Бизнес и инвестиции",
        items: ["E-1 — торговая виза", "E-2 — инвестиционная виза", "EB-5 — иммиграция через инвестиции"],
      },
      {
        title: "Иммиграционные программы",
        items: ["EB-1", "EB-2", "EB-2 NIW", "EB-3"],
      },
      {
        title: "Другие визы",
        items: ["B1/B2 — деловая и туристическая", "F-1 — студенческая"],
      },
    ],
  },
  {
    key: "uk",
    name: "Великобритания",
    flag: "🇬🇧",
    categories: [
      {
        title: "Рабочие визы",
        items: [
          "Skilled Worker Visa",
          "Health and Care Worker Visa",
          "Global Talent Visa",
          "Scale-up Visa",
          "High Potential Individual Visa",
          "Innovator Founder Visa",
        ],
      },
      {
        title: "Бизнес",
        items: ["Innovator Founder Visa", "Global Business Mobility"],
      },
      {
        title: "Учеба",
        items: ["Student Visa", "Child Student Visa"],
      },
      {
        title: "Туризм",
        items: ["Standard Visitor Visa"],
      },
    ],
  },
  {
    key: "de",
    name: "Германия",
    flag: "🇩🇪",
    categories: [
      {
        title: "Программы",
        items: [
          "EU Blue Card",
          "Skilled Worker Visa",
          "Opportunity Card (Chancenkarte)",
          "Job Seeker",
          "Self-Employment Visa",
          "Student Visa",
          "Family Reunification",
        ],
      },
    ],
  },
  {
    key: "fr",
    name: "Франция",
    flag: "🇫🇷",
    categories: [
      {
        title: "Программы",
        items: ["Talent Passport", "Work Visa", "Business Visa", "Student Visa", "Visitor Visa"],
      },
    ],
  },
  {
    key: "it",
    name: "Италия",
    flag: "🇮🇹",
    categories: [
      {
        title: "Программы",
        items: ["Work Visa", "EU Blue Card", "Self Employment Visa", "Investor Visa", "Student Visa"],
      },
    ],
  },
  {
    key: "nl",
    name: "Нидерланды",
    flag: "🇳🇱",
    categories: [
      {
        title: "Программы",
        items: ["Highly Skilled Migrant", "EU Blue Card", "Startup Visa", "Self-employed Visa", "Student Visa"],
      },
    ],
  },
  {
    key: "other",
    name: "Остальные страны Европы",
    flag: "🇪🇺",
    categories: [
      {
        title: "Мы помогаем оформить",
        items: [
          "рабочие визы",
          "разрешения на работу",
          "визы для квалифицированных специалистов",
          "бизнес-визы",
          "инвестиционные программы",
          "студенческие визы",
          "семейную иммиграцию",
        ],
      },
    ],
    note: "Норвегия, Бельгия, Швеция, Литва, Латвия и другие страны Европы",
  },
];

export const WHY_US = [
  { title: "Индивидуальный подход", icon: "target" },
  { title: "Анализ шансов перед началом работы", icon: "chart" },
  { title: "Подготовка полного пакета документов", icon: "folder" },
  { title: "Проверка всех документов", icon: "check" },
  { title: "Сопровождение до получения результата", icon: "flag" },
  { title: "Конфиденциальность", icon: "lock" },
  { title: "Международный опыт", icon: "globe" },
  { title: "Поддержка на каждом этапе", icon: "support" },
];

export const PROCESS_STEPS = [
  "Первичная консультация",
  "Анализ ситуации",
  "Подбор оптимальной визовой программы",
  "Подготовка документов",
  "Подача заявления",
  "Сопровождение до принятия решения",
  "Подготовка к переезду",
];

export const FAQ_ITEMS = [
  {
    q: "Какие страны доступны?",
    a: "США, Великобритания и большинство стран Европы.",
  },
  {
    q: "Можно ли оформить рабочую визу без работодателя?",
    a: "Для некоторых программ — да, для других требуется предложение о работе.",
  },
  {
    q: "Помогаете ли вы с подготовкой документов?",
    a: "Да, мы сопровождаем клиента на всех этапах.",
  },
  {
    q: "Можно ли получить консультацию онлайн?",
    a: "Да, консультации проводятся дистанционно для клиентов из любой страны.",
  },
];
