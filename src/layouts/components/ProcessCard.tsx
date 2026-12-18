import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface ProcessCardProps {
  logo: string;
  title: string;
  content: string;
}

const ProcessCard: React.FC<ProcessCardProps> = ({ logo, title, content }) => {
  const stepMatch = title.match(/^(\d+)\.\s*(.+)$/);
  const stepNum = stepMatch ? stepMatch[1] : null;
  const cleanTitle = stepMatch ? stepMatch[2] : title;

  return (
    <div
      className="group relative p-6 sm:p-7 xl:p-8 rounded-3xl border border-primary/30 hover:border-primary/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_-16px_rgba(147,122,255,0.42)] flex flex-col items-center text-center overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, color-mix(in srgb, var(--color-primary) 18%, var(--color-body)) 0%, var(--color-body) 58%, color-mix(in srgb, var(--color-primary-light) 22%, var(--color-body)) 100%)",
      }}
    >
      {/* Top luminous hairline */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Elevated Icon Container */}
      <div className="relative mb-4 size-14 rounded-2xl bg-primary/18 border border-primary/40 grid place-items-center shadow-[0_8px_24px_-6px_rgba(147,122,255,0.45)] group-hover:scale-110 transition-transform duration-300">
        <ImageMod src={logo} alt={`${cleanTitle} icon`} className="size-8 object-contain" />
      </div>

      {stepNum && (
        <span className="mb-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/20 border border-primary/35 text-[11px] font-bold tracking-widest text-primary uppercase">
          Step {stepNum}
        </span>
      )}

      <h3 className="text-h5-sm font-bold font-secondary text-white group-hover:text-primary transition-colors">
        {cleanTitle}
      </h3>
      <div className="w-12 h-0.5 my-3 rounded-full bg-linear-to-r from-primary/25 via-primary to-primary/25" />
      <p className="text-sm sm:text-base text-text-light/85 leading-relaxed">
        {content}
      </p>
    </div>
  );
};

export default ProcessCard;
