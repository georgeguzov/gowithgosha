"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import FadeImage from "@/components/FadeImage";
import TripReviews from "@/components/TripReviews";
import VideoModal from "@/components/VideoModal";
import { pastTrips, type PastTrip } from "@/lib/pastTrips";

const vp = { once: true, margin: "0px 0px 150px 0px" } as const;

// Desaturated "memory" look that comes back to life on hover.
const faded =
  "grayscale-[85%] sepia-[20%] brightness-[0.7] group-hover:grayscale-0 group-hover:sepia-0 group-hover:brightness-100 transition-[filter] duration-1000 ease-out";

export function DoneStamp({ date, className = "" }: { date: string; className?: string }) {
  return (
    <div
      className={`pointer-events-none select-none -rotate-12 rounded-xl border-2 border-[#d4a843]/80 p-1 text-[#d4a843] shadow-[0_0_30px_rgba(212,168,67,0.15)] ${className}`}
    >
      <div className="rounded-lg border border-dashed border-[#d4a843]/60 px-4 py-2 text-center bg-[#0a0a0f]/40 backdrop-blur-[2px]">
        <p className="text-[10px] uppercase tracking-[0.35em] opacity-80">Go With Gosha</p>
        <p className="text-lg md:text-xl font-black uppercase tracking-[0.12em] leading-tight">Тур пройден</p>
        <p className="text-[11px] font-semibold tracking-[0.3em]">✓ {date}</p>
      </div>
    </div>
  );
}

// Polaroids scattered on the right; they fan out when the card is hovered.
const polaroidPos = [
  { rest: "rotate-[-9deg] translate-x-[-70%] translate-y-[8%]", fan: "group-hover:rotate-[-14deg] group-hover:translate-x-[-118%] group-hover:translate-y-[2%]" },
  { rest: "rotate-[6deg] translate-x-[-30%] translate-y-[-14%]", fan: "group-hover:rotate-[-4deg] group-hover:translate-x-[-52%] group-hover:translate-y-[-24%]" },
  { rest: "rotate-[-3deg] translate-x-[5%] translate-y-[18%]", fan: "group-hover:rotate-[5deg] group-hover:translate-x-[14%] group-hover:translate-y-[24%]" },
  { rest: "rotate-[10deg] translate-x-[38%] translate-y-[-6%]", fan: "group-hover:rotate-[14deg] group-hover:translate-x-[80%] group-hover:translate-y-[-12%]" },
];

function Polaroids({ frames }: { frames: string[] }) {
  return (
    <div className="relative h-full w-full">
      {frames.slice(0, 4).map((src, i) => (
        <motion.div
          key={src}
          initial={{ opacity: 0, y: -40, scale: 1.15 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={vp}
          transition={{ duration: 0.55, delay: 0.25 + i * 0.12, ease: [0.34, 1.4, 0.64, 1] }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42%] max-w-[200px]"
          style={{ zIndex: i === 2 ? 4 : i }}
        >
          <div
            className={`bg-[#f3efe6] p-2 pb-7 rounded-[3px] shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${polaroidPos[i].rest} ${polaroidPos[i].fan}`}
          >
            <div className="relative aspect-square overflow-hidden">
              <FadeImage
                src={src}
                alt=""
                fill
                sizes="200px"
                className={`object-cover ${faded}`}
                style={{ transitionDelay: `${100 + i * 120}ms` }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function PastTripCard({ trip }: { trip: PastTrip }) {
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={vp}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group noise relative rounded-[2rem] overflow-hidden border border-white/[0.08] hover:border-[#d4a843]/30 transition-colors duration-500 min-h-[560px] md:min-h-[460px]"
    >
      {/* Whole card is the link; inner buttons sit above it */}
      <Link href={`/${trip.slug}`} aria-label={`${trip.title} — программа прошедшего тура`} className="absolute inset-0 z-30" />

      {/* Full-bleed photo, a faded memory that comes back to colour on hover */}
      <div className="absolute inset-0 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]">
        <FadeImage
          src={trip.image}
          alt={trip.title}
          fill
          className={`object-cover object-[50%_35%] ${faded}`}
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/85 md:via-[#0a0a0f]/75 to-[#0a0a0f]/30" />

      <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 h-full min-h-[inherit]">
        {/* Info */}
        <div className="md:col-span-6 lg:col-span-5 p-7 md:p-10 flex flex-col justify-end md:justify-center order-2 md:order-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full border border-[#d4a843]/40 text-[#d4a843] bg-[#d4a843]/[0.08] whitespace-nowrap">
              ✓ Тур пройден
            </span>
            <span className="text-xs text-[#f5f0e8]/45">{trip.dates}</span>
          </div>

          <p className="text-xs text-[#f5f0e8]/45 uppercase tracking-[0.3em] mb-2">
            {trip.country} · {trip.subtitle}
          </p>
          <h3 className="text-3xl md:text-5xl font-bold text-[#f5f0e8] leading-[1.05] mb-6">{trip.title}</h3>

          <div className="flex items-stretch gap-5 mb-8">
            {trip.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={vp}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`pr-5 ${i < trip.stats.length - 1 ? "border-r border-white/10" : ""}`}
              >
                <p className="text-3xl font-bold text-[#d4a843] leading-none">{s.value}</p>
                <p className="text-[11px] text-[#f5f0e8]/45 mt-1.5 whitespace-pre-line leading-tight">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {trip.film && (
            <button
              onClick={() => setFilmOpen(true)}
              className="relative z-40 mb-4 flex items-center gap-4 rounded-2xl glass-red px-4 py-3 text-left hover:bg-[#c8102e]/15 transition-colors self-start"
            >
              <span className="w-11 h-11 rounded-full bg-[#c8102e] flex items-center justify-center text-white shrink-0 animate-pulse-glow">▶</span>
              <span>
                <span className="block text-sm font-semibold text-[#f5f0e8]">Фильм о поездке</span>
                <span className="block text-xs text-[#f5f0e8]/50">Как это было{trip.film.duration && ` · ${trip.film.duration}`}</span>
              </span>
            </button>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f0e8] text-[#0a0a0f] px-5 py-2.5 text-sm font-semibold transition-transform duration-300 group-hover:scale-[1.03]">
              Смотреть, как это было
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
            {trip.reviews.length > 0 && (
              <span className="text-xs text-[#f5f0e8]/40">💬 {trip.reviews.length} отзывов</span>
            )}
          </div>
        </div>

        {/* Polaroids + stamp */}
        <div className="relative md:col-span-6 lg:col-span-7 h-64 md:h-auto order-1 md:order-2 pointer-events-none">
          <Polaroids frames={trip.frames} />
          <motion.div
            initial={{ scale: 1.8, opacity: 0, rotate: -30 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={vp}
            transition={{ duration: 0.45, delay: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute z-10 right-4 bottom-0 md:right-8 md:bottom-8 origin-center scale-[0.8] sm:scale-100"
          >
            <DoneStamp date={trip.finished} />
          </motion.div>
        </div>
      </div>

      {trip.film && (
        <VideoModal src={filmOpen ? trip.film.src : null} poster={trip.film.poster} onClose={() => setFilmOpen(false)} />
      )}
    </motion.article>
  );
}

export default function PastTrips() {
  if (pastTrips.length === 0) return null;
  const reviews = pastTrips.flatMap((t) => t.reviews);

  return (
    <section id="past-tours" className="relative z-10 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.5 }}
          className="flex items-baseline gap-4 mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#f5f0e8]/80">Прошедшие туры</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#d4a843]/25 to-transparent" />
          <span className="hidden sm:inline text-xs uppercase tracking-[0.3em] text-[#f5f0e8]/30">Как это было</span>
        </motion.div>

        <div className="space-y-6">
          {pastTrips.map((trip) => (
            <PastTripCard key={trip.slug} trip={trip} />
          ))}
        </div>

        {reviews.length > 0 && (
          <div className="mt-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#f5f0e8]/40 mb-5">Голоса группы</p>
            <TripReviews reviews={reviews} />
          </div>
        )}
      </div>
    </section>
  );
}
