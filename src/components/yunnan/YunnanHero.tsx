"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { yunnan, yunnanPriceLabel } from "@/lib/yunnan";

function LandscapeBackground() {
  return (
    <>
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <Image src={yunnan.cover} alt="Лопин, Юньнань" fill priority className="object-cover opacity-40" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/20 to-[#0a0a0f]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgba(212,168,67,0.22),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_15%_85%,rgba(90,160,90,0.14),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_85%_75%,rgba(200,16,46,0.12),transparent)]" />
      {/* Drifting mist */}
      <motion.div
        className="absolute -inset-x-1/4 top-1/3 h-1/3 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(245,240,232,0.07),transparent)] blur-2xl"
        animate={{ x: ["-6%", "6%", "-6%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]" />
    </>
  );
}

export default function YunnanHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <LandscapeBackground />

      <motion.div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20 md:pt-0" style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          <span className="glass-red rounded-full px-4 py-2 text-sm flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse" />
            <span className="text-[#f5f0e8]/80">Набор открыт · {yunnan.dates}</span>
          </span>
          <span className="rounded-full px-4 py-2 text-sm border border-[#d4a843]/40 bg-[#d4a843]/[0.08] text-[#d4a843]">
            🧭 Тур-разведка
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight mb-6"
        >
          <span className="block text-[#f5f0e8]">Рапс, Рис</span>
          <span className="block gradient-text">и Туман</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-[#f5f0e8]/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Золотые рапсовые поля Лопина, рисовые террасы Юаньяна из списка ЮНЕСКО и старинный Цзяньшуй.
          <br />
          Юго-восток Юньнани — 9 дней настоящего Китая без толп.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-[#c8102e] rounded-full text-white font-semibold text-lg overflow-hidden transition-transform duration-300 hover:scale-105 animate-pulse-glow"
          >
            <span className="relative z-10">Хочу в тур</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#c8102e] to-[#ff3355] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#program"
            className="px-8 py-4 glass rounded-full text-[#f5f0e8]/80 font-medium text-lg hover:text-white hover:border-white/20 transition-colors duration-300"
          >
            Смотреть программу ↓
          </a>
        </motion.div>

        {(yunnan.priceFrom || yunnan.seats) && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-4 text-sm text-[#f5f0e8]/40 flex items-center justify-center gap-3 flex-wrap"
          >
            {yunnan.priceFrom && (
              <span>{yunnanPriceLabel}</span>
            )}
            {yunnan.priceFrom && yunnan.seats && <span>·</span>}
            {yunnan.seats && (
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse" />
                осталось {yunnan.seats.left} из {yunnan.seats.total} мест
              </span>
            )}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex justify-center gap-10 md:gap-16"
        >
          {[
            { value: "9", label: "дней" },
            { value: "4", label: "города" },
            { value: "1300", label: "лет\nтеррасам" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#d4a843]">{stat.value}</div>
              <div className="text-sm text-[#f5f0e8]/50 whitespace-pre-line">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-[#d4a843]" />
        </div>
      </motion.div>
    </section>
  );
}
