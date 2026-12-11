"use client";

import { motion, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import FadeImage from "@/components/FadeImage";
import LeadModal from "@/components/LeadModal";
import SeatsMeter from "@/components/SeatsMeter";
import type { Trip, TripStatus } from "@/lib/trips";

const vp = { once: true, margin: "0px 0px 150px 0px" } as const;

const statusUi: Record<
  TripStatus,
  { badge: string; cta: string; accent: string; badgeClass: string; noteClass: string; ctaClass: string; dot: string }
> = {
  open: {
    badge: "Набор открыт",
    cta: "Подробнее →",
    accent: "#c8102e",
    badgeClass: "bg-[#0a0a0f]/70 border border-[#c8102e]/50 text-[#f5f0e8] backdrop-blur-md",
    noteClass: "border-[#c8102e]/25 bg-[#c8102e]/[0.06]",
    ctaClass: "bg-[#c8102e] text-white group-hover:bg-[#e0173a] shadow-[0_0_24px_rgba(200,16,46,0.35)]",
    dot: "bg-[#ff3355]",
  },
  demand: {
    badge: "Сбор спроса",
    cta: "Оставить заявку →",
    accent: "#d4a843",
    badgeClass: "bg-[#0a0a0f]/70 border border-[#d4a843]/50 text-[#f0cf7a] backdrop-blur-md",
    noteClass: "border-dashed border-[#d4a843]/35 bg-[#d4a843]/[0.05]",
    ctaClass: "border border-[#d4a843]/40 text-[#f0cf7a] group-hover:bg-[#d4a843]/15",
    dot: "bg-[#d4a843]",
  },
  partner: {
    badge: "Тур с партнёром",
    cta: "Программа у партнёра ↗",
    accent: "#4fb3bf",
    badgeClass: "bg-[#0a0a0f]/70 border border-[#4fb3bf]/50 text-[#9fe0e8] backdrop-blur-md",
    noteClass: "border-[#4fb3bf]/25 bg-[#4fb3bf]/[0.05]",
    ctaClass: "border border-[#4fb3bf]/40 text-[#9fe0e8] group-hover:bg-[#4fb3bf]/15",
    dot: "bg-[#4fb3bf]",
  },
};

export default function TripCard({ trip, index }: { trip: Trip; index: number }) {
  const ui = statusUi[trip.status];
  const cardRef = useRef<HTMLDivElement>(null);
  const tilt = trip.featured ? 3 : 7;
  const rotateX = useSpring(0, { stiffness: 150, damping: 15 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 15 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * tilt);
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * tilt);
  }
  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const [leadOpen, setLeadOpen] = useState(false);
  const external = trip.status === "partner";
  const href = external ? trip.href ?? "#" : `/${trip.slug}`;
  const f = trip.featured;

  const card = (
    <>
      {/* Photo */}
      <div className={`relative shrink-0 overflow-hidden ${f ? "h-64 sm:h-80 md:h-auto md:min-h-[420px] md:col-span-7" : "h-52 md:h-60"}`}>
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]">
          <FadeImage
            src={trip.image}
            alt={trip.title}
            fill
            className="object-cover"
            sizes={f ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 640px) 100vw, 50vw"}
            priority={f}
          />
        </div>
        <div className={`absolute inset-0 ${f ? "bg-gradient-to-t md:bg-gradient-to-r from-[#0a0a0f]/85 via-[#0a0a0f]/10 to-transparent md:from-transparent md:via-transparent md:to-[#0a0a0f]/70" : "bg-gradient-to-t from-[#0a0a0f]/85 via-transparent to-transparent"}`} />

        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 ${ui.badgeClass}`}>
            <span className={`relative w-1.5 h-1.5 rounded-full ${ui.dot}`}>
              <span className={`absolute inset-0 rounded-full ${ui.dot} animate-ping`} />
            </span>
            {ui.badge}
          </span>
          {trip.highlights?.map((h, i) => (
            <motion.span
              key={h}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={vp}
              transition={{ delay: 0.5 + i * 0.12 }}
              className={
                trip.status === "demand"
                  ? "text-xs font-semibold px-3 py-1 rounded-full bg-[#0a0a0f]/70 border border-dashed border-[#d4a843]/60 text-[#f0cf7a] backdrop-blur-md"
                  : "shimmer text-xs font-semibold px-3 py-1 rounded-full bg-[#d4a843]/90 text-[#1a1408]"
              }
            >
              {trip.status === "demand" ? "? " : i === 0 ? "★ " : "✓ "}
              {h}
            </motion.span>
          ))}
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
          <p className="text-xs text-[#f5f0e8]/70 uppercase tracking-[0.25em]">{trip.country}</p>
          {trip.duration !== "—" && (
            <p className="text-xs text-[#f5f0e8]/70 whitespace-nowrap">{trip.duration}</p>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={`flex-1 flex flex-col ${f ? "p-6 md:p-8 md:col-span-5" : "p-5"}`}>
        {trip.partner && <PartnerLockup partner={trip.partner} />}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-2" style={{ color: ui.accent }}>
          {trip.dates}
        </p>
        <h3 className={`font-bold text-[#f5f0e8] mb-1 leading-tight ${f ? "text-2xl md:text-4xl" : "text-xl"}`}>{trip.title}</h3>
        <p className="text-sm text-[#f5f0e8]/50 mb-4">{trip.subtitle}</p>

        {trip.note && (
          <div className={`rounded-2xl border px-4 py-3 mb-4 flex gap-3 ${ui.noteClass}`}>
            <span className="text-xl leading-none mt-0.5">{trip.note.icon}</span>
            <div>
              <p className="text-sm font-semibold text-[#f5f0e8]/90">{trip.note.title}</p>
              <p className="text-xs text-[#f5f0e8]/55 leading-relaxed mt-0.5">{trip.note.text}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-5">
          {trip.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/[0.04] text-[#f5f0e8]/55 border border-white/[0.08]">
              {tag}
            </span>
          ))}
        </div>

        {trip.seats && <SeatsMeter total={trip.seats.total} left={trip.seats.left} className="mb-5" />}

        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] text-[#f5f0e8]/40 uppercase tracking-widest">Стоимость</p>
            <p className="text-lg font-bold text-[#d4a843] truncate">{trip.price}</p>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300 ${ui.ctaClass}`}>
            {ui.cta}
          </span>
        </div>
      </div>
    </>
  );

  const className = `group h-full glass rounded-3xl overflow-hidden transition-[border-color] duration-300 hover:border-white/20 ${
    f ? "flex flex-col md:grid md:grid-cols-12" : "flex flex-col"
  }`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
      viewport={vp}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={f ? "sm:col-span-2" : ""}
    >
      {trip.status === "demand" ? (
        <>
          <button type="button" onClick={() => setLeadOpen(true)} className={`${className} w-full text-left`}>
            {card}
          </button>
          <LeadModal
            open={leadOpen}
            onClose={() => setLeadOpen(false)}
            tripLabel={`${trip.country} (сбор заявок)`}
            title={`Хочу в тур: ${trip.title}`}
            text={`${trip.dates}. Сейчас идёт сбор спроса: тур состоится, только если наберётся группа. Оставь контакт — это ни к чему не обязывает, напишу, как только станет ясно.`}
          />
        </>
      ) : (
        <CardLink href={href} external={external} className={className}>
          {card}
        </CardLink>
      )}
    </motion.div>
  );
}

function CardLink({ href, external, className, children }: { href: string; external: boolean; className: string; children: ReactNode }) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

// «Nesin Travel × Go With Gosha» — совместный тур
function PartnerLockup({ partner }: { partner: string }) {
  return (
    <div className="relative mb-4 rounded-2xl p-px bg-gradient-to-r from-[#4fb3bf]/60 via-[#d4a843]/50 to-[#c8102e]/60 bg-[length:200%_100%] animate-[shimmer_6s_linear_infinite]">
      <div className="flex items-center justify-center gap-3 rounded-[15px] bg-[#0f1117] px-4 py-2.5">
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#9fe0e8] whitespace-nowrap">{partner}</span>
        <motion.span
          animate={{ rotate: [0, 90, 90, 180] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.7, 1] }}
          className="text-[#d4a843] text-base leading-none"
        >
          ×
        </motion.span>
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#f5f0e8] whitespace-nowrap">Go With Gosha</span>
      </div>
    </div>
  );
}
