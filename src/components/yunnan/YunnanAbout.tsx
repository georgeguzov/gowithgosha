"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";
import FadeImage from "@/components/FadeImage";

// Маршрут: ночёвки = луны; переезд к следующей точке — иконка на линии
const stops = [
  { name: "Куньмин", nights: 1, img: "/yunnan-kunming-noodles.jpg", note: "старт", next: "🚐" },
  { name: "Каменный лес", nights: 0, img: "/yunnan-shilin.jpg", note: "по пути", next: "🚐" },
  { name: "Лопин", nights: 2, img: "/yunnan-luoping-field.jpg", note: "рапс", next: "🚐" },
  { name: "Юаньян", nights: 3, img: "/yunnan-duoyishu-dawn.jpg", note: "террасы", next: "🚐" },
  { name: "Цзяньшуй", nights: 2, img: "/yunnan-shuanglong-bridge.jpg", note: "старый город", next: "🚄" },
  { name: "Куньмин", nights: 0, img: null, note: "финиш", next: null },
];

const features = [
  { img: "/yunnan-luoping-field.jpg", kicker: "Сезон", title: "Рапс в цвету, террасы в воде", desc: "Начало марта — то самое время, когда видно и то и другое.", span: "md:col-span-2" },
  { img: "/yunnan-laohuzui-sunset.jpg", kicker: "Свет", title: "Рассветы и закаты", desc: "Туман над Цзиньцзифэн, облака ниже Дуоишу, золото Лаохуцзуй.", span: "" },
  { img: "/yunnan-shilin.jpg", kicker: "ЮНЕСКО ×2", title: "Каменный лес и террасы хани", desc: "Террасам больше 1300 лет.", span: "" },
  { img: "/yunnan-hani-house.jpg", kicker: "Люди", title: "Живые деревни", desc: "«Грибные» дома хани, буйволы на межах, рынки и пасеки среди полей.", span: "md:col-span-2" },
  { img: "/yunnan-kunming-noodles.jpg", kicker: "Вкус", title: "Юньнань на вкус", desc: "Лапша «через мост», кухня хани, рапсовый мёд, тофу на углях.", span: "md:col-span-2" },
  { img: "/yunnan-luoping-hiker.jpg", kicker: "Кадры", title: "Фото, за которые не стыдно", desc: "Каждая точка — в своё лучшее время дня.", span: "" },
];

const vp = { once: true, margin: "0px 0px -60px 0px" } as const;
const STEP = 0.22;

// Parent-driven reveals: one observer per block, children animate in sequence via `custom`.
const pop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i: number) => ({ opacity: 1, scale: 1, transition: { duration: 0.45, delay: i * STEP, ease: [0.34, 1.56, 0.64, 1] as const } }),
};
const draw = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 100% 0)" },
  show: (i: number) => ({ opacity: 1, clipPath: "inset(0 0% 0% 0)", transition: { duration: 0.35, delay: i * STEP + 0.18 } }),
};
const fade = {
  hidden: { opacity: 0 },
  show: (i: number) => ({ opacity: 1, transition: { delay: i * STEP + 0.35 } }),
};
const tile = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const } }),
};
const ease = [0.22, 1, 0.36, 1] as const;

function Moons({ n }: { n: number }) {
  if (n === 0) return <span className="text-[11px] text-[#f5f0e8]/35">без ночёвки</span>;
  return (
    <span className="flex items-center gap-0.5 text-[11px] text-[#d4a843]">
      {Array.from({ length: n }, (_, i) => (
        <span key={i}>☾</span>
      ))}
      <span className="ml-1 text-[#f5f0e8]/45">
        {n} {n === 1 ? "ночь" : "ночи"}
      </span>
    </span>
  );
}

function RouteJourney() {
  return (
    <div className="glass rounded-3xl p-6 md:p-10 mb-4">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] text-[#f5f0e8]/40 uppercase tracking-[0.3em] mb-2">Маршрут</p>
          <p className="text-2xl md:text-3xl font-bold">
            6 <span className="text-[#d4a843]">→</span> 14 марта
            <span className="text-[#f5f0e8]/40 font-normal text-lg"> · 9 дней, 8 ночей</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#f5f0e8]/50">
          <span>🚐 микроавтобус с водителем</span>
          <span>🚄 скоростной поезд</span>
        </div>
      </div>

      <motion.div initial="hidden" whileInView="show" viewport={vp} className="flex flex-col lg:flex-row lg:items-start">
        {stops.map((s, i) => (
          <Fragment key={i}>
            <motion.div
              variants={pop}
              custom={i}
              className="flex lg:flex-col items-center gap-4 lg:gap-3 lg:w-28 shrink-0 lg:text-center"
            >
              <div className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden ring-2 ring-[#d4a843]/40 shrink-0 bg-[#d4a843]/10 flex items-center justify-center">
                {s.img ? (
                  <FadeImage src={s.img} alt={s.name} fill sizes="80px" className="object-cover" />
                ) : (
                  <span className="text-2xl">🏁</span>
                )}
              </div>
              <div className="lg:flex lg:flex-col lg:items-center">
                <p className="font-semibold text-[#f5f0e8] leading-tight">{s.name}</p>
                <p className="text-[11px] uppercase tracking-widest text-[#f5f0e8]/35 mb-1">{s.note}</p>
                {s.next ? <Moons n={s.nights} /> : <span className="text-[11px] text-[#f5f0e8]/45">✈ вылет домой</span>}
              </div>
            </motion.div>

            {s.next && (
              <div className="relative flex lg:flex-1 items-center lg:justify-center h-10 lg:h-20 ml-8 lg:ml-0">
                {/* the line draws itself between the stops */}
                <motion.div
                  variants={draw}
                  custom={i}
                  className={`absolute left-0 top-0 h-full lg:top-1/2 lg:h-0 lg:w-full ${
                    s.next === "🚄"
                      ? "border-l-2 lg:border-l-0 lg:border-t-2 border-[#c8102e]/70"
                      : "border-l-2 lg:border-l-0 lg:border-t-2 border-dashed border-[#d4a843]/50"
                  }`}
                />
                <motion.span
                  variants={fade}
                  custom={i}
                  className="relative -ml-3 lg:ml-0 text-sm bg-[#121218] rounded-full px-1"
                >
                  {s.next}
                </motion.span>
              </div>
            )}
          </Fragment>
        ))}
      </motion.div>
    </div>
  );
}

function InfoTiles() {
  const tiles = [
    { icon: "🛂", label: "Виза", value: "Не нужна", sub: "Беларусь — безвиз до 30 дней" },
    { icon: "🚐", label: "Переезды", value: "Без забот", sub: "Скоростной поезд и микроавтобус с водителем" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
      {tiles.map((t, i) => (
        <motion.div
          key={t.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.45, delay: i * 0.08, ease }}
          className="glass rounded-2xl p-5 flex items-center gap-4"
        >
          <span className="text-3xl">{t.icon}</span>
          <div>
            <p className="text-[11px] text-[#f5f0e8]/40 uppercase tracking-widest">{t.label}</p>
            <p className="text-lg font-bold text-[#f5f0e8]">{t.value}</p>
            <p className="text-xs text-[#f5f0e8]/45">{t.sub}</p>
          </div>
        </motion.div>
      ))}

      {/* Нагрузка — шкала из трёх делений */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        transition={{ duration: 0.45, delay: 0.16, ease }}
        className="glass rounded-2xl p-5 flex items-center gap-4"
      >
        <span className="text-3xl">🥾</span>
        <div className="flex-1">
          <p className="text-[11px] text-[#f5f0e8]/40 uppercase tracking-widest">Нагрузка</p>
          <div className="flex items-center gap-3">
            <p className="text-lg font-bold text-[#f5f0e8]">Умеренная</p>
            <div className="flex items-end gap-1">
              {[0, 1, 2].map((b) => (
                <motion.span
                  key={b}
                  initial={{ scaleY: 0.2, opacity: 0.2 }}
                  whileInView={{ scaleY: 1, opacity: b === 0 ? 1 : 0.2 }}
                  viewport={vp}
                  transition={{ delay: 0.5 + b * 0.1 }}
                  className={`w-2 rounded-sm origin-bottom ${b === 0 ? "bg-[#d4a843]" : "bg-white"}`}
                  style={{ height: 8 + b * 5 }}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-[#f5f0e8]/45">Ранние выезды ради рассветов, прогулки по деревням, пеший спуск по рисовым террасам</p>
        </div>
      </motion.div>
    </div>
  );
}

function FeatureBento() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={vp} className="grid grid-cols-1 md:grid-cols-3 auto-rows-[240px] md:auto-rows-[280px] gap-4">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          variants={tile}
          custom={i}
          className={`group relative rounded-3xl overflow-hidden ${f.span}`}
        >
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
            <FadeImage src={f.img} alt={f.title} fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d4a843] mb-2">{f.kicker}</p>
            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">{f.title}</h3>
            <p className="text-sm text-white/65 leading-relaxed mt-1.5 max-w-md">{f.desc}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function YunnanAbout() {
  return (
    <section className="relative py-24 px-6 overflow-hidden" id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_0%_50%,rgba(212,168,67,0.07),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, ease }}
          className="text-center mb-14"
        >
          <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">О туре</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl mx-auto">
            Настоящий Китай —
            <span className="gradient-text"> без толп</span>
          </h2>
          <p className="mt-6 text-[#f5f0e8]/55 max-w-2xl mx-auto leading-relaxed">
            Золотые рапсовые поля Лопина, рисовые террасы Юаньяна из списка ЮНЕСКО и старинный город Цзяньшуй.
          </p>
        </motion.div>

        {/* Scouting notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5, ease }}
          className="rounded-3xl border border-dashed border-[#d4a843]/40 bg-[#d4a843]/[0.05] p-6 md:p-8 mb-4 flex flex-col md:flex-row gap-5 items-start"
        >
          <motion.div
            animate={{ rotate: [0, 18, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-4xl shrink-0"
          >
            🧭
          </motion.div>
          <div>
            <p className="text-[#d4a843] text-sm font-semibold uppercase tracking-[0.3em] mb-2">Это тур-разведка</p>
            <p className="text-base md:text-lg text-[#f5f0e8]/85 leading-relaxed">
              Мы впервые проводим этот маршрут в таком формате и собираем первую группу путешественников.
              Основные точки, логистика и программа планируются заранее.
            </p>
            <p className="mt-3 text-[#f5f0e8]/55">
              При этом некоторые детали могут корректироваться в зависимости от погоды, состояния дорог, сезонности цветения и местных условий — зато вы увидите Юньнань{" "}
              <span className="text-[#d4a843] font-semibold">раньше, чем маршрут станет готовым продуктом</span>.
            </p>
          </div>
        </motion.div>

        <RouteJourney />
        <InfoTiles />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          className="text-xs uppercase tracking-[0.3em] text-[#f5f0e8]/40 mb-5"
        >
          Почему этот маршрут
        </motion.p>
        <FeatureBento />
      </div>
    </section>
  );
}
