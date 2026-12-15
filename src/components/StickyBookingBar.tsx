"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { yunnan, yunnanPriceLabel } from "@/lib/yunnan";

export default function StickyBookingBar() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [500, 750], [0, 1]);
  const translateY = useTransform(scrollY, [500, 750], [80, 0]);

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none"
      style={{ opacity }}
    >
      <motion.div
        className="pointer-events-auto bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/[0.08] px-4 pt-3"
        style={{ y: translateY, paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
      >
        <div className="max-w-6xl mx-auto flex items-center gap-3 sm:gap-6">
          <div className="hidden sm:block flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#f5f0e8] truncate">{yunnan.title}</p>
            <p className="text-xs text-[#f5f0e8]/50">{yunnan.dates} · 9 дней</p>
          </div>

          {yunnan.seats && (
            <div className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8102e] animate-pulse shrink-0" />
              <span className="text-xs sm:text-sm text-[#f5f0e8]/60">
                Осталось{" "}
                <span className="text-[#f5f0e8] font-semibold">{yunnan.seats.left}</span>{" "}
                из {yunnan.seats.total} мест
              </span>
            </div>
          )}

          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            {yunnan.priceFrom && (
              <span className="text-base sm:text-lg font-bold text-[#d4a843] whitespace-nowrap">
                {yunnanPriceLabel}
              </span>
            )}
            <a
              href="#contact"
              className="bg-[#c8102e] hover:bg-[#e01535] active:bg-[#a00c24] px-5 py-2.5 rounded-full text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              Забронировать →
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
