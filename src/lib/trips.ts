// Предстоящие туры на главной.
//   open    — свой тур, набор открыт, ведёт на страницу тура
//   demand  — собираем заявки: даты есть, но тур состоится, если наберётся группа (форма в модалке)
//   partner — тур партнёра, я соорганизатор; программа и бронь на сайте партнёра

import { yunnan, yunnanPriceLabel } from "@/lib/yunnan";

export type TripStatus = "open" | "demand" | "partner";

export type Seats = { total: number; left: number };

export type Trip = {
  slug: string;
  country: string;
  title: string;
  subtitle: string;
  dates: string;
  duration: string;
  price: string;
  image: string;
  tags: string[];
  status: TripStatus;
  /** Широкая карточка на всю строку — главное направление */
  featured?: boolean;
  /** Плашки поверх фото, например «Ключевое направление» */
  highlights?: string[];
  note?: { icon: string; title: string; text: string };
  /** Внешняя ссылка: программа тура на сайте партнёра */
  href?: string;
  /** Совместный тур: показывает связку «Партнёр × Go With Gosha» */
  partner?: string;
  /** Счётчик мест; не задан — не показывается */
  seats?: Seats | null;
};

export const NESIN_TRAVEL_URL = "https://nesin-travel.com/";
const NESIN_TASMANIA_URL = "https://nesin-travel.com/tasmania";

export const trips: Trip[] = [
  {
    slug: "yunnan",
    country: "Китай · Юньнань",
    title: yunnan.title,
    subtitle: yunnan.route,
    dates: yunnan.dates,
    duration: "9 дней",
    price: yunnanPriceLabel,
    image: yunnan.cover,
    tags: ["Рапсовые поля", "Рисовые террасы", "Рассветы", "Тур-разведка"],
    status: "open",
    featured: true,
    highlights: ["Ключевое направление", "Тур точно состоится"],
    seats: yunnan.seats,
    note: {
      icon: "🇨🇳",
      title: "Китай — моё главное направление",
      text: "Уже провёл здесь тур осенью 2026 и возвращаюсь снова. Даты подтверждены — тур состоится.",
    },
  },
  {
    slug: "australia",
    country: "Австралия · Тасмания",
    title: "От Сиднея до Тасмании",
    subtitle: "Сидней · Голубые горы · Тасмания · Great Ocean Road",
    dates: "12–22 февраля 2027",
    duration: "11 дней",
    price: "$4 900",
    image: "/travel-australia-twelve-apostles-1.jpg",
    tags: ["Тасмания", "Роуд-трип", "Дикая природа", "Great Ocean Road"],
    status: "partner",
    partner: "Nesin Travel",
    href: NESIN_TASMANIA_URL,
    note: {
      icon: "🤝",
      title: "Совместный тур с Nesin Travel",
      text: "Я еду соорганизатором. Полная программа, условия и бронирование — на сайте Nesin Travel.",
    },
  },
  {
    slug: "indonesia",
    country: "Индонезия",
    title: "Неизведанная Индонезия",
    subtitle: "Бали + Ява + Комодо",
    dates: "17–26 марта 2027",
    duration: "10 дней",
    price: "Уточняется",
    image: "/travel-indonesia-komodo-padar.jpg",
    tags: ["Острова", "Джунгли", "Снорклинг", "Комьюнити"],
    status: "demand",
    highlights: ["Тур под вопросом"],
    note: {
      icon: "📋",
      title: "Идёт сбор спроса",
      text: "Даты определены, но группа может не собраться — тогда тур не состоится. Заявка ни к чему не обязывает: соберётся группа — напишу первым.",
    },
  },
];
