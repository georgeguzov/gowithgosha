"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const flags = [
  "🇮🇩", "🇹🇭", "🇻🇳", "🇯🇵", "🇰🇷", "🇨🇳", "🇮🇳", "🇲🇦",
  "🇹🇷", "🇮🇹", "🇫🇷", "🇪🇸", "🇵🇹", "🇬🇧", "🇳🇱", "🇩🇪",
  "🇨🇾", "🇬🇷", "🇵🇱", "🇺🇦", "🇷🇴", "🇸🇬", "🇸🇷",
];

export default function YuliaGuide() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-16 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(212,168,67,0.04),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Text */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">Турлидер</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Юля <span className="gradient-text">— ваш турлидер</span>
            </h2>

            <div className="space-y-4 text-[#f5f0e8]/70 leading-relaxed">
              <p>
                Юля посетила <span className="text-[#d4a843] font-semibold">31 страну</span>, работает вожатой
                в детских и взрослых лагерях и увлекается фотографией. Сейчас путешествует по миру нон-стопом.
              </p>
              <p>
                Ей нравится открывать новые места, ловить интересные моменты и, главное,{" "}
                <span className="text-[#f5f0e8] font-medium">объединять людей</span>.
              </p>
              <p>
                Благодаря опыту работы в лагерях Юля знает, как создавать атмосферу, в которой незнакомые
                люди быстро становятся одной командой, находят общий язык и начинают дружить.
              </p>
              <p className="text-[#f5f0e8]/50 italic">
                «Мне нравится, когда после путешествия люди говорят, что нашли не просто попутчиков,
                а друзей — людей, с которыми хочется встречаться снова.»
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["31 страна", "Вожатый", "Фотограф", "Создаёт вайб"].map((tag) => (
                <span key={tag} className="glass px-4 py-2 rounded-full text-sm text-[#f5f0e8]/70">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Avatar & flags */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-first lg:order-last"
          >
            <div className="relative mx-auto lg:ml-auto lg:mr-0 w-72 h-72 md:w-80 md:h-80">
              {/* Rotating rings */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#c8102e]/30"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dashed border-[#d4a843]/20"
              />

              {/* Avatar */}
              <div className="absolute inset-8 rounded-full overflow-hidden neon-border">
                <Image src="/юля.jpg" alt="Юля" fill className="object-cover" style={{ objectPosition: "center 45%" }} sizes="240px" />
              </div>

              {/* Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 glass-red rounded-2xl px-4 py-2 text-center"
              >
                <div className="text-2xl font-bold text-[#d4a843]">31</div>
                <div className="text-xs text-[#f5f0e8]/60">страна</div>
              </motion.div>
            </div>

            {/* Flags */}
            <div className="mt-8 flex flex-wrap gap-2 justify-center lg:justify-end">
              {flags.map((flag, i) => (
                <span key={i} className="text-2xl">{flag}</span>
              ))}
              <span className="text-sm text-[#f5f0e8]/30 self-center ml-1">и ещё 8+</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
