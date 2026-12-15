"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import type { CSSProperties } from "react";

// Inline styles required: Tailwind JIT can't detect grid props from dynamic class strings.
// objectPosition set per-photo to keep faces visible after object-cover crop.
const photos: { src: string; alt: string; style: CSSProperties; objPos?: string }[] = [
  { src: "/юля3.jpg",                        alt: "Группа в лесу",                     style: { gridColumn: "1",          gridRow: "1 / span 2" }, objPos: "center 65%" },
  { src: "/group-neon-street.jpg",           alt: "Ночная прогулка, Чунцин",           style: { gridColumn: "2",          gridRow: "1" },           objPos: "center 40%" },
  { src: "/group-chongqing-raffles.jpg",     alt: "Небоскрёбы Чунцина",               style: { gridColumn: "3",          gridRow: "1" },           objPos: "center 55%" },
  { src: "/group-chongqing-night.jpg",       alt: "Вся группа, Чунцин ночью",          style: { gridColumn: "2 / span 2", gridRow: "2" },           objPos: "center 60%" },
  { src: "/group-wulong-stairs.jpg",         alt: "Ущелье Улун",                       style: { gridColumn: "1",          gridRow: "3" },           objPos: "center 50%" },
  { src: "/group-chongqing-hongyadong.jpg",  alt: "Хунъяэдун, Чунцин",                style: { gridColumn: "2",          gridRow: "3" },           objPos: "center 50%" },
  { src: "/IMG_1114.JPG",                    alt: "Наша группа",                       style: { gridColumn: "3",          gridRow: "3" },           objPos: "center 55%" },
];

export default function TripStory() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(212,168,67,0.05),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">История</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            От путешествий с&nbsp;друзьями —<br />
            <span className="gradient-text">к путешествиям для&nbsp;друзей</span>
          </h2>
          <div className="space-y-5 text-[#f5f0e8]/65 leading-relaxed text-left">
            <p>
              Раньше мы просто путешествовали с друзьями: вместе открывали новые места, пробовали что-то
              впервые, спонтанно меняли планы, много смеялись и создавали воспоминания, к которым потом
              хотелось возвращаться.
            </p>
            <p>
              Со временем пришло понимание: хочется делиться этим ощущением не только с близкими, но и с
              другими людьми — знакомить их друг с другом и создавать компании, в которых незнакомцы
              становятся друзьями.
            </p>
            <p>
              И теперь вместе мы хотим превратить эту идею в нечто большее — создавать небольшие
              путешествия для людей, которым близок такой же подход к жизни и открытиям. Чтобы каждая
              поездка была не просто маршрутом по новым местам, а{" "}
              <span className="text-[#d4a843] font-medium">общим приключением</span>, после которого
              остаются впечатления, истории и новые друзья.
            </p>
          </div>
        </motion.div>

        {/* Photo grid — mobile: 2-col simple, desktop: 3-col explicit placement */}
        <div className="hidden md:grid grid-cols-3 gap-3" style={{ gridAutoRows: "260px" }}>
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              className="relative rounded-2xl overflow-hidden group"
              style={photo.style}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                style={photo.objPos ? { objectPosition: photo.objPos } : undefined}
                sizes="33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Mobile: simple 2-column grid, no spanning */}
        <div className="grid md:hidden grid-cols-2 auto-rows-[200px] gap-2">
          {photos.map((photo, i) => (
            <motion.div
              key={`m-${photo.src}`}
              className={`relative rounded-2xl overflow-hidden group${i === 0 ? " row-span-2" : ""}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                style={photo.objPos ? { objectPosition: photo.objPos } : undefined}
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
