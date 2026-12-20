"use client";

import Image from "next/image";

export default function BrandLogo({ size = "header" }: { size?: "header" | "footer" }) {
  const isFooter = size === "footer";

  return (
    <div className="inline-flex items-center gap-3 shrink-0 group select-none">
      {/* Truly Transparent Brushed Steel & Copper AE Monogram */}
      <div
        className={`relative shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isFooter ? "w-12 h-10" : "w-10 h-8"
        }`}
      >
        <Image
          src="/images/ae-brand-mark.webp"
          alt="Ajay Enterprises Emblem"
          width={isFooter ? 48 : 40}
          height={isFooter ? 38 : 32}
          priority
          className="w-full h-full object-contain"
        />
      </div>

      {/* Crisp Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <div
          className={`flex items-baseline gap-1.5 font-body uppercase ${
            isFooter ? "text-[1.1rem] sm:text-[1.2rem]" : "text-[0.95rem] sm:text-[1.02rem]"
          }`}
        >
          <span className="font-bold tracking-[0.08em] text-white">Ajay</span>
          <span className="font-light tracking-[0.16em] text-white/85">
            Enterprises
          </span>
        </div>

        <span
          className={`font-body font-medium uppercase tracking-[0.22em] text-white/45 mt-1.5 ${
            isFooter ? "text-[8.5px]" : "text-[7.5px] sm:text-[8px]"
          }`}
        >
          Iron · Steel · Glass · Aluminium
        </span>
      </div>
    </div>
  );
}
