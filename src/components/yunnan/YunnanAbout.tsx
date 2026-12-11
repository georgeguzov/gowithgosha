"use client";

import { motion } from "framer-motion";

const facts = [
  { icon: "🗓️", label: "Даты", value: "6–14 марта" },
  { icon: "🗺️", label: "Маршрут", value: "Куньмин – Каменный лес – Лопин – Юаньян – Цзяньшуй – Куньмин" },
  { icon: "🛏️", label: "Ночёвки", value: "Куньмин 1, Лопин 2, Юаньян 3, Цзяньшуй 2" },
  { icon: "🚐", label: "Переезды", value: "Скоростной поезд и комфортный микроавтобус с водителем" },
  { icon: "🛂", label: "Виза", value: "Для граждан Беларуси не нужна, безвиз до 30 дней" },
  { icon: "🥾", label: "Нагрузка", value: "Лёгкая: ранние подъёмы на рассветы и пеший спуск по террасам" },
];

const features = [
  { icon: "🌼", title: "Самый красивый сезон", desc: "В начале марта ещё цветёт рапс, а террасы ещё залиты водой и отражают небо." },
  { icon: "🌅", title: "Рассветы и закаты", desc: "Пики Цзиньцзифэн в тумане, облака ниже террас Дуоишу, красное золото Лаохуцзуй." },
  { icon: "🏛", title: "Два объекта ЮНЕСКО", desc: "Каменный лес Шилинь и рисовые террасы хани, которым больше 1300 лет." },
  { icon: "🍄", title: "Живые деревни", desc: "«Грибные» дома хани, буйволы на межах, местные рынки и пасеки среди полей." },
  { icon: "🔥", title: "Юньнань на вкус", desc: "Лапша «через мост», блюда народа хани, рапсовый мёд и тофу на углях в Цзяньшуе." },
  { icon: "📸", title: "Фото, за которые не стыдно", desc: "Маршрут построен вокруг света: лучшие точки — в лучшее время дня." },
];

const vp = { once: true, margin: "-60px" } as const;

export default function YunnanAbout() {
  return (
    <section className="relative py-24 px-6 overflow-hidden" id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_0%_50%,rgba(212,168,67,0.07),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">О туре</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl mx-auto">
            Настоящий Китай —
            <span className="gradient-text"> без толп</span>
          </h2>
          <p className="mt-6 text-[#f5f0e8]/55 max-w-2xl mx-auto leading-relaxed">
            9 дней и 8 ночей по юго-востоку Юньнани: золотые рапсовые поля Лопина, рисовые террасы Юаньяна
            из списка ЮНЕСКО и старинный город Цзяньшуй.
          </p>
        </motion.div>

        {/* Scouting notice */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-3xl border border-dashed border-[#d4a843]/40 bg-[#d4a843]/[0.05] p-8 md:p-10 mb-12 flex flex-col md:flex-row gap-6 items-start"
        >
          <div className="text-4xl shrink-0">🧭</div>
          <div>
            <p className="text-[#d4a843] text-sm font-semibold uppercase tracking-[0.3em] mb-3">Это тур-разведка</p>
            <p className="text-base md:text-lg text-[#f5f0e8]/85 leading-relaxed">
              Мы впервые проходим этот маршрут и собираем его вместе с первой группой: проверяем отели, дороги,
              смотровые площадки и тайминг. Программа может немного меняться прямо на месте — из-за погоды,
              цветения рапса и того, как пойдёт день.
            </p>
            <p className="mt-4 text-[#f5f0e8]/55 leading-relaxed">
              Зато вы увидите Юньнань <span className="text-[#d4a843] font-semibold">раньше, чем маршрут станет готовым продуктом</span>,
              и поможете сделать его лучше.
            </p>
          </div>
        </motion.div>

        {/* Quick facts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-12">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={vp}
              transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.04 }}
              className="glass rounded-2xl px-5 py-4 flex items-start gap-3"
            >
              <span className="text-xl shrink-0">{f.icon}</span>
              <div>
                <p className="text-[11px] text-[#f5f0e8]/40 uppercase tracking-widest mb-1">{f.label}</p>
                <p className="text-sm text-[#f5f0e8]/80 leading-snug">{f.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={vp}
              transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.04 }}
              className="glass rounded-2xl p-6 group hover:border-[#c8102e]/30 transition-[border-color,transform] duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-[#f5f0e8] mb-2">{f.title}</h3>
              <p className="text-sm text-[#f5f0e8]/50 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
