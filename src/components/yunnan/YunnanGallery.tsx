"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { yunnanGallery, yunnanPhotoCredits } from "@/lib/yunnan";

export default function YunnanGallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {yunnanGallery.map((group, g) => (
          <div key={group.title}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: g * 0.15 }}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-6"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-[#f5f0e8]">{group.title}</h3>
              <span className="text-[#f5f0e8]/30 text-lg">— {group.days}</span>
              <div className="sm:flex-1 h-px w-full sm:w-auto bg-gradient-to-r from-[#d4a843]/30 to-transparent" />
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
              {group.photos.map((photo, i) => {
                const isSolo = group.photos.length === 1;
                const isTall = "tall" in photo && photo.tall;
                const isWide = !isSolo && "wide" in photo && photo.wide;
                const colSpan = isSolo ? "col-span-2 md:col-span-3" : isWide ? "col-span-2" : "";
                const rowSpan = isTall ? "row-span-2" : "";
                return (
                <motion.div
                  key={photo.src}
                  className={`relative rounded-2xl overflow-hidden group ${colSpan} ${rowSpan}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    style={"objPos" in photo && photo.objPos ? { objectPosition: photo.objPos as string } : undefined}
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute bottom-3 left-4 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {photo.label}
                  </span>
                </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        <details className="text-xs text-[#f5f0e8]/30">
          <summary className="cursor-pointer hover:text-[#f5f0e8]/50 transition-colors">
            Фото: Wikimedia Commons — авторы и лицензии
          </summary>
          <p className="mt-3 leading-relaxed">
            {yunnanPhotoCredits.map((c, i) => (
              <span key={c.file}>
                <a
                  href={`https://commons.wikimedia.org/wiki/File:${c.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#f5f0e8]/60"
                >
                  {c.author}
                </a>{" "}
                ({c.license}){i < yunnanPhotoCredits.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </details>
      </div>
    </section>
  );
}
