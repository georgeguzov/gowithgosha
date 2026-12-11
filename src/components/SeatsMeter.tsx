"use client";

import { motion } from "framer-motion";

const plural = (n: number) =>
  n % 10 === 1 && n % 100 !== 11 ? "место" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "места" : "мест";

// Места в группе: занятые — закрашенные кружки, свободные — пустые.
export default function SeatsMeter({ total, left, className = "" }: { total: number; left: number; className?: string }) {
  const taken = total - left;
  const few = left <= Math.max(2, Math.round(total * 0.3));
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <p className="text-xs text-[#f5f0e8]/50 uppercase tracking-widest">Места в группе</p>
        <p className={`text-sm font-semibold whitespace-nowrap ${few ? "text-[#ff5a73]" : "text-[#f5f0e8]/80"}`}>
          {left === 0 ? "Мест нет" : `Осталось ${left} ${plural(left)} из ${total}`}
        </p>
      </div>
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 400, damping: 18 }}
            className={`h-2.5 flex-1 rounded-full ${i < taken ? "bg-gradient-to-r from-[#c8102e] to-[#ff3355]" : "border border-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}
