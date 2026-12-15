import type { ProgramDay } from "@/components/Program";
import type { FaqItem } from "@/components/FAQ";
import type { TripMapData } from "@/components/TripMap";

export const yunnan = {
  title: "Рапс, Рис и Туман",
  route: "Куньмин · Лопин · Юаньян · Цзяньшуй",
  dates: "6–14 марта 2027",
  datesShort: "6–14 марта",
  cover: "/yunnan-luoping-peaks.jpg",
  priceFrom: 1890 as number | null,
  // Места в группе. null = счётчик скрыт.
  seats: { total: 8, left: 4 } as { total: number; left: number } | null,
};

const fmtUsd = (n: number) => "$" + n.toLocaleString("ru-RU").replace(/\s/g, "\u2009");
export const yunnanPriceLabel = yunnan.priceFrom ? `от ${fmtUsd(yunnan.priceFrom)}` : "Уточняется";

export const yunnanGallery = [
  {
    title: "Куньмин",
    days: "день 1",
    photos: [
      { src: "/IMG_1213.PNG", label: "Парк Цуйху, Куньмин", wide: true },
    ],
  },
  {
    title: "Лопин",
    days: "дни 2–4",
    photos: [
      { src: "/yunnan-luoping-peaks.jpg", label: "Luoping, Yunnan" },
      { src: "/yunnan-luoping-hiker.jpg", label: "Luoping, Yunnan", tall: true },
      { src: "/yunnan-luoping-field.jpg", label: "Luoping, Yunnan" },
      { src: "/yunnan-jiulong-waterfall.jpg", label: "Jiulong Waterfalls" },
      { src: "/yunnan-luoping-village.jpg", label: "Luoping, Yunnan" },
    ],
  },
  {
    title: "Юаньян",
    days: "дни 4–7",
    photos: [
      { src: "/yunnan-duoyishu-dawn.jpg", label: "Duoyishu, Yuanyang" },
      { src: "/yunnan-yuanyang-fog.jpg", label: "Yuanyang, Yunnan" },
      { src: "/yunnan-azheke.jpg", label: "Azheke village" },
      { src: "/yunnan-hani-house.jpg", label: "Hani mushroom house" },
      { src: "/yunnan-buffaloes.jpg", label: "Yuanyang, Yunnan" },
      { src: "/yunnan-laohuzui-sunset.jpg", label: "Laohuzui, Yuanyang" },
      { src: "/IMG_1210.JPG", label: "Рассвет над террасами", tall: true },
      { src: "/IMG_1211.JPG", label: "Аэрофото, Юаньян" },
      { src: "/IMG_1212.JPG", label: "Розовый закат, Юаньян" },
      { src: "/IMG_1204.PNG", label: "Зимние террасы" },
    ],
  },
  {
    title: "Цзяньшуй",
    days: "дни 7–9",
    photos: [
      { src: "/yunnan-shuanglong-bridge.jpg", label: "Shuanglong Bridge", wide: true },
      { src: "/yunnan-jianshui-garden.jpg", label: "Zhu Family Garden" },
      { src: "/yunnan-jianshui-moon-gate.jpg", label: "Zhu Family Garden" },
      { src: "/yunnan-tuanshan-gate.jpg", label: "Tuanshan village" },
      { src: "/yunnan-confucius-temple.jpg", label: "Confucian Temple, Jianshui" },
      { src: "/IMG_1216.PNG", label: "Лунные ворота, Цзяньшуй" },
    ],
  },
];

// Фото — Wikimedia Commons, лицензии CC требуют указать автора.
export const yunnanPhotoCredits = [
  { author: "Anders Johnson", license: "CC BY 3.0", file: "Luoping_-_panoramio.jpg" },
  { author: "Anders Johnson", license: "CC BY 3.0", file: "Luoping_-_panoramio_(1).jpg" },
  { author: "Anders Johnson", license: "CC BY 3.0", file: "Luoping_-_panoramio_(2).jpg" },
  { author: "Fanghong", license: "CC BY-SA 3.0", file: "Canola_field_in_Luoping.JPG" },
  { author: "Rain Shadow", license: "CC BY-SA 3.0", file: "Luoping2_(68965975).jpeg" },
  { author: "Zhangmoon618", license: "CC BY-SA 3.0", file: "Jiulong_waterfalls_in_Luoping,_Yunnan,_China.jpg" },
  { author: "N509FZ", license: "CC BY-SA 4.0", file: "Crossing_the_Bridge_Rice_Noodles_full_ingredients_in_Mengzi_(20200126132053).jpg" },
  { author: "Uwe Aranas / CEphoto", license: "CC BY-SA 3.0", file: "Shilin_Yunnan_China_Shilin-Stone-Forest-01.jpg" },
  { author: "Takeaway", license: "CC BY-SA 3.0", file: "Yuanyang_sunset_rice_terraced_mountain.jpg" },
  { author: "chensiyuan", license: "CC BY-SA 4.0", file: "1_yuanyang_rice_terrace_duoyishu_sunrise_2012.jpg" },
  { author: "chensiyuan", license: "CC BY-SA 4.0", file: "1_yuanyang_county_rice_terrace_bada_view_2012.jpg" },
  { author: "chensiyuan", license: "CC BY-SA 4.0", file: "1_yuanyang_aerial_pano_2018.jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Sunrise_over_Duoyishu_(48636607421).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Rice_Terrace_Hikers_(48645863972).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Water_Buffaloes_(48649084787).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Mushroom_House_(48651347727).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Moon_Gate_(48667222941).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "Liufang_Pavilion_(48674574821).jpg" },
  { author: "David Stanley", license: "CC BY 2.0", file: "North_Gate_of_Tuanshan_(48685764036).jpg" },
  { author: "Yumeto", license: "CC BY-SA 4.0", file: "20251218_Azheke_(132437).jpg" },
  { author: "Xin", license: "CC BY-SA 4.0", file: "Shuanglong_Bridge_Jianshui.JPG" },
  { author: "Vmenkov", license: "CC BY-SA 3.0", file: "Jianshui_Confucian_Temple_-_P1360934.JPG" },
];

export const yunnanDays: ProgramDay[] = [
  {
    day: 1,
    emoji: "🛬",
    title: "Привет, Юньнань",
    city: "Куньмин",
    image: "/yunnan-kunming-noodles.jpg",
    desc: "Прилетаем в Куньмин, заселяемся и отдыхаем после перелёта. Если останутся силы — вечерняя прогулка по парку Цуйху у Зелёного озера.\n\nВечером приветственный ужин: пробуем знаменитую юньнаньскую лапшу «через мост» (гоцяо мисянь) и знакомимся с группой.",
    highlights: ["Встреча в аэропорту", "Парк Цуйху", "Лапша «через мост» 🍜"],
  },
  {
    day: 2,
    emoji: "🪨",
    title: "Каменный лес и Лопин",
    city: "Шилинь → Лопин",
    image: "/yunnan-shilin.jpg",
    desc: "Утром выезжаем из Куньмина на микроавтобусе. По дороге — Каменный лес Шилинь (ЮНЕСКО): лабиринт известняковых скал высотой с многоэтажный дом, легенда об Ашиме и народ сани.\n\nОбедаем по дороге, заселяемся в Лопине и встречаем закат на пиках Цзиньцзифэн («Золотой петух») — конусы гор среди жёлтых рапсовых полей, самый узнаваемый вид Лопина.",
    highlights: ["Каменный лес Шилинь", "Закат на Цзиньцзифэн", "Рапсовые поля 🌼"],
  },
  {
    day: 3,
    emoji: "🌼",
    title: "Золотой Лопин",
    city: "Лопин",
    image: "/yunnan-luoping-terraces.jpg",
    desc: "Весь день катаемся по Лопину — одному из главных рапсовых районов Китая: десятки тысяч гектаров цветущих полей.\n\nРассвет на пиках Цзиньцзифэн, когда туман лежит между горами. Улиточные поля Нюцзе — спиральные террасы, похожие на гигантский отпечаток пальца. Каскад водопадов Цзюлун среди рапсовых полей. И пасеки, где пробуем местный рапсовый мёд. Вечер свободный или второй закат — по погоде.",
    highlights: ["Рассвет в тумане", "Улиточные поля Нюцзе", "Водопады Цзюлун", "Рапсовый мёд 🍯"],
  },
  {
    day: 4,
    emoji: "🚐",
    title: "Дорога к террасам",
    city: "Лопин → Юаньян",
    image: "/yunnan-laohuzui-sunset.jpg",
    desc: "Самый долгий переезд за тур: около 5–6 часов в пути с остановками на обед и виды. Зато вечером уже стоим над рисовыми террасами, которым больше 1300 лет.\n\nЗаселяемся в гостевой дом прямо у террас, встречаем закат на Лаохуцзуй («Пасть тигра») — залитые водой террасы отсвечивают красным и золотым — и ужинаем блюдами народа хани.",
    highlights: ["Переезд с видами", "Закат на Лаохуцзуй", "Ужин народа хани"],
  },
  {
    day: 5,
    emoji: "🌅",
    title: "Рассвет над облаками",
    city: "Юаньян",
    image: "/yunnan-duoyishu-sunrise.jpg",
    desc: "Встаём затемно и едем на рассвет в Дуоишу — самую известную точку на террасах. Если повезёт, облака лежат ниже нас, а залитые поля отражают розовое небо.\n\nПосле завтрака и отдыха — деревня Ачжэкэ со старинными «грибными» домами хани под соломенными крышами, где до сих пор живут семьи. Узнаём, как здесь выращивают рис на склонах больше тысячи лет. Закат — на террасах Бада, одной из самых больших смотровых площадок.",
    highlights: ["Рассвет в Дуоишу", "Деревня Ачжэкэ 🍄", "Закат на Бада"],
  },
  {
    day: 6,
    emoji: "🥾",
    title: "Внутри террас",
    city: "Юаньян",
    image: "/yunnan-terraces-hikers.jpg",
    desc: "Сегодня не только смотрим сверху, а спускаемся в сами террасы. Второй шанс на рассвет — выбираем точку по погоде и туману.\n\nИдём пешком по тропам между деревнями, по которым местные ходят на поля: узкие межи, ручьи, буйволы и крестьяне за работой. Если совпадём с рыночным днём — местный рынок с тканями народов хани и и, специями и уличной едой. Потом свободное время на фото и отдых, а закат — на новой точке или повтор лучшей.",
    highlights: ["Треккинг по террасам", "Местный рынок", "Буйволы и деревни 🐃"],
  },
  {
    day: 7,
    emoji: "🏯",
    title: "Старый город Цзяньшуй",
    city: "Юаньян → Цзяньшуй",
    image: "/yunnan-jianshui-moon-gate.jpg",
    desc: "Последний рассвет на террасах — и около 2,5 часа дороги в Цзяньшуй, старый город с храмами, усадьбами и узкими улочками.\n\nЗаселяемся в отель в старом городе, гуляем по Саду семьи Чжу — огромной купеческой усадьбе эпохи Цин с дворами, прудами и резными галереями. Вечером — башня Чаоян («маленькие ворота Тяньаньмэнь») и знаменитый цзяньшуйский тофу на углях, который жарят прямо на улице.",
    highlights: ["Последний рассвет", "Сад семьи Чжу", "Тофу на углях 🔥"],
  },
  {
    day: 8,
    emoji: "🚂",
    title: "Храмы, мосты и керамика",
    city: "Цзяньшуй",
    image: "/yunnan-shuanglong-bridge.jpg",
    desc: "Полный день в Цзяньшуе и окрестностях. Храм Конфуция — один из самых больших в Китае, с прудом и старыми кипарисами. Едем на старом поезде по узкоколейке к мосту Двух драконов (17 арок с павильонами) и в деревню Туаньшань со старыми купеческими усадьбами, где туристов почти нет.\n\nЗаглядываем в мастерскую цзяньшуйской керамики, гуляем по старому городу, а вечером — прощальный ужин всей группой.",
    highlights: ["Храм Конфуция", "Поезд по узкоколейке", "Мост Двух драконов", "Прощальный ужин ❤️"],
  },
  {
    day: 9,
    emoji: "✈️",
    title: "До новых приключений",
    city: "Цзяньшуй → Куньмин",
    image: "/yunnan-yuanyang-aerial.jpg",
    desc: "Спокойное утро, завтрак и выселение. Скоростной поезд из Цзяньшуя в Куньмин, трансфер в аэропорт и вылет.\n\nВремя поезда подбираем под ваш рейс, с запасом.",
    highlights: ["Скоростной поезд", "Трансфер в аэропорт", "Домой с фото 📸"],
  },
];

export const yunnanMap: TripMapData = {
  stops: [
    { name: "Куньмин", lat: 25.0389, lng: 102.7183, day: "Дни 1, 9", desc: "Старт и финиш, лапша «через мост»", main: true },
    { name: "Каменный лес", lat: 24.817, lng: 103.325, day: "День 2", desc: "Скалы Шилинь, ЮНЕСКО" },
    { name: "Лопин", lat: 24.8846, lng: 104.3087, day: "Дни 2–4", desc: "Рапсовые поля, Цзиньцзифэн, водопады", main: true },
    { name: "Юаньян", lat: 23.1, lng: 102.77, day: "Дни 4–7", desc: "Рисовые террасы хани, рассветы", main: true },
    { name: "Цзяньшуй", lat: 23.6347, lng: 102.827, day: "Дни 7–9", desc: "Старый город, храм Конфуция", main: true },
  ],
  route: [
    [25.0389, 102.7183],
    [24.817, 103.325],
    [24.8846, 104.3087],
    [23.1, 102.77],
    [23.6347, 102.827],
    [25.0389, 102.7183],
  ],
  center: [24.05, 103.45],
  zoom: 7,
  labels: [
    { text: "🚐 микроавтобус", at: [23.95, 103.75] },
    { text: "🚄 скоростной поезд", at: [24.35, 102.45] },
  ],
};

export const yunnanFaqs: FaqItem[] = [
  {
    q: "Что значит «тур-разведка»?",
    a: "Мы впервые проводим этот маршрут в таком формате и собираем первую группу путешественников. Основные точки, логистика и программа планируются заранее. При этом некоторые детали могут корректироваться в зависимости от погоды, состояния дорог, сезонности цветения и местных условий.",
  },
  {
    q: "Почему именно начало марта?",
    a: "Это самый красивый сезон: в Лопине ещё цветёт рапс, а террасы Юаньяна ещё залиты водой и отражают небо. Через пару недель рапс отцветает, а террасы начинают засаживать.",
  },
  {
    q: "Насколько тур тяжёлый физически?",
    a: "По нагрузке тур умеренный: ранние выезды ради рассветов, прогулки по деревням, пеший спуск по рисовым террасам. Сильных нагрузок нет, но готовность вставать затемно и ходить по неровной поверхности обязательна. Удобная обувь — ваш лучший друг.",
  },
  {
    q: "Что делать, если погода будет плохой?",
    a: "В случае дождя, тумана или других погодных условий мы скорректируем время посещения некоторых локаций и предложим альтернативные активности. Туман над террасами — это кстати отдельная красота, так что плохая погода не всегда враг.",
  },
  {
    q: "Кто такая Юля и почему она едет с нами?",
    a: "Юля — наш второй организатор и турлидер. Она побывала в 31 стране, работает вожатой и знает, как создать атмосферу, в которой незнакомые люди быстро становятся командой. С Юлей в группе всегда есть вайб — она снимает на фотоаппарат, держит энергию и знает, как сделать так, чтобы всем было хорошо.",
  },
  {
    q: "Нужна ли виза?",
    a: "Для граждан Беларуси виза не нужна — безвиз до 30 дней. Для других паспортов подскажем актуальные правила въезда перед поездкой.",
  },
  {
    q: "Как добраться до Куньмина?",
    a: "Куньмин — крупный международный хаб, туда удобно лететь с пересадкой через Пекин, Шанхай, Гуанчжоу или другие азиатские города. После записи поможем подобрать оптимальный перелёт по цене и времени.",
  },
  {
    q: "Как мы перемещаемся?",
    a: "Между Куньмином, Лопином, Юаньяном и Цзяньшуем едем на комфортном микроавтобусе с водителем, а обратно в Куньмин — на скоростном поезде. Самый длинный переезд — Лопин → Юаньян, около 5–6 часов с остановками.",
  },
  {
    q: "Сколько человек в группе?",
    a: "Небольшая группа — до 8 человек, как и во всех моих турах. Больше свободы, больше общения и ощущение поездки с друзьями, а не в составе туристического потока.",
  },
];
