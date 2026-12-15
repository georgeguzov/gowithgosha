"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { yunnan, yunnanPriceLabel } from "@/lib/yunnan";
import SeatsMeter from "@/components/SeatsMeter";

const included = [
  "Проживание 8 ночей: Куньмин, Лопин, Юаньян (гостевой дом у террас), Цзяньшуй",
  "Встреча в аэропорту Куньмина и трансфер в отель",
  "Микроавтобус с водителем на весь маршрут",
  "Скоростной поезд Цзяньшуй → Куньмин и трансфер в аэропорт",
  "Входные билеты по программе",
  "Поезд по узкоколейке к мосту Двух драконов",
  "Приветственный и прощальный ужины",
  "Сопровождение двух организаторов на протяжении путешествия",
  "Мы снимаем на фотоаппарат — фотографии и контент-съёмка в подарок",
];

const notIncluded = [
  "Перелёт до Куньмина и обратно",
  "Остальные обеды и ужины",
  "Личные покупки и сувениры",
  "Медицинская страховка",
];

export default function YunnanPricing() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="booking" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(200,16,46,0.1),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 40 }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">Стоимость</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            {yunnan.title}&nbsp;— <span className="gradient-text whitespace-nowrap">{yunnan.priceFrom ? yunnanPriceLabel : "уточняется"}</span>
          </h2>
          <p className="text-[#f5f0e8]/50 max-w-xl mx-auto">
            Маршрут, отели, переезды и все основные активности организуем мы.{" "}
            {yunnan.priceFrom
              ? "Оставьте заявку — пришлём условия брони и ответы на вопросы."
              : "Оставьте заявку — пришлём точную стоимость и условия брони первым."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <motion.div
            initial={{ y: 30 }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-lg font-semibold text-[#f5f0e8] mb-6 flex items-center gap-2">
              <span className="text-2xl">✅</span> Включено в стоимость
            </h3>
            <ul className="space-y-3">
              {included.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ x: -10 }}
                  animate={inView ? { x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
                  className="flex items-start gap-3 text-sm text-[#f5f0e8]/70"
                >
                  <span className="text-[#d4a843] mt-0.5 shrink-0">·</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ y: 30 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-lg font-semibold text-[#f5f0e8] mb-6 flex items-center gap-2">
                <span className="text-2xl">📋</span> Оплачивается отдельно
              </h3>
              <ul className="space-y-3">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#f5f0e8]/50">
                    <span className="text-[#f5f0e8]/30 mt-0.5 shrink-0">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ y: 30 }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-red rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#f5f0e8]/50 uppercase tracking-widest mb-1">Даты</p>
                  <p className="text-xl font-bold text-[#f5f0e8]">{yunnan.dates}</p>
                </div>
                <div className="text-4xl">🗓️</div>
              </div>
              <div className="border-t border-white/[0.08] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#f5f0e8]/50 uppercase tracking-widest mb-1">Формат</p>
                  <p className="text-base font-semibold text-[#f5f0e8]">Тур-разведка</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#f5f0e8]/50 uppercase tracking-widest mb-1">Статус</p>
                  <p className="text-base font-semibold text-[#f5f0e8] flex items-center gap-1.5 justify-end whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse" /> Набор открыт
                  </p>
                </div>
              </div>
              {yunnan.seats && (
                <SeatsMeter total={yunnan.seats.total} left={yunnan.seats.left} className="border-t border-white/[0.08] pt-4" />
              )}
            </motion.div>
          </div>
        </div>

        {/* Yulia card — trust signal before the CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass rounded-3xl p-7 flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8"
        >
          <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 ring-2 ring-[#d4a843]/40">
            <Image src="/юля.jpg" alt="Юля" fill className="object-cover" style={{ objectPosition: "center 45%" }} sizes="80px" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs text-[#c8102e] uppercase tracking-widest font-semibold mb-1">Турлидер</p>
            <h3 className="text-xl font-bold text-[#f5f0e8] mb-2">С нами едет Юля</h3>
            <p className="text-sm text-[#f5f0e8]/70 leading-relaxed max-w-xl">
              Юля побывала в 31 стране, работает вожатой в лагерях и увлекается фотографией.
              Благодаря опыту работы с людьми она умеет создавать атмосферу, в которой незнакомые
              быстро становятся одной командой — находят общий язык и начинают дружить.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
              {["31 страна", "Вожатый", "Фотограф", "Создаёт вайб"].map((tag) => (
                <span key={tag} className="text-xs border border-[#d4a843]/30 text-[#d4a843]/70 rounded-full px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30 }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="text-center"
        >
          <a
            href="#contact"
            className="group relative inline-flex px-10 py-5 bg-[#c8102e] rounded-full text-white font-semibold text-lg overflow-hidden transition-transform duration-300 hover:scale-105 animate-pulse-glow"
          >
            <span className="relative z-10">Забронировать место →</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#c8102e] to-[#ff3355] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          {yunnan.seats && (
            <p className="mt-3 text-sm text-[#f5f0e8]/40 flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse" />
              Осталось {yunnan.seats.left} из {yunnan.seats.total} мест
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
