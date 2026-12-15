"use client";

import LeadForm from "@/components/LeadForm";

export default function ContactForm({ tripLabel = "Китай" }: { tripLabel?: string }) {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(200,16,46,0.07),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#c8102e] text-sm font-semibold uppercase tracking-[0.3em] mb-4">Хочу в тур</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Оставьте <span className="gradient-text">заявку</span>
          </h2>
          <p className="text-[#f5f0e8]/50 leading-relaxed">
            Напишите свои контакты — мы свяжемся с вами в течение дня и ответим на все вопросы.
          </p>
        </div>

        <LeadForm tripLabel={tripLabel} />
      </div>
    </section>
  );
}