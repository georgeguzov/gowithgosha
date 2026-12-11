"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import LeadForm from "@/components/LeadForm";

const noop = () => () => {};

// Заявка без отдельной страницы тура: сбор спроса прямо с карточки на главной.
export default function LeadModal({
  open,
  onClose,
  tripLabel,
  title,
  text,
}: {
  open: boolean;
  onClose: () => void;
  tripLabel: string;
  title: string;
  text: string;
}) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Portal to <body>: the tilted card's transform would otherwise trap `position: fixed`.
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#101016] border border-white/10 p-5 sm:p-6"
          >
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute top-4 right-4 glass w-10 h-10 rounded-full text-white/70 hover:text-white text-xl"
            >
              ×
            </button>
            <p className="text-[#d4a843] text-xs font-semibold uppercase tracking-[0.3em] mb-2">Сбор спроса</p>
            <h3 className="text-2xl font-bold text-[#f5f0e8] mb-2 pr-12">{title}</h3>
            <p className="text-sm text-[#f5f0e8]/55 leading-relaxed mb-5">{text}</p>
            <LeadForm tripLabel={tripLabel} successText="Записал! Напишу, как только тур подтвердится." />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
