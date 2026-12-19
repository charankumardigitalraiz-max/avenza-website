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
      className="group relative rounded-3xl border border-primary/25 hover:border-primary/65 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_-16px_rgba(56,189,248,0.3)] flex flex-col justify-between text-left overflow-hidden"
      style={{
        background:
          "linear-gradient(150deg, color-mix(in srgb, var(--color-primary) 14%, var(--color-light)) 0%, var(--color-body) 58%, color-mix(in srgb, var(--color-primary-light) 18%, var(--color-body)) 100%)",
      }}
    >
      {/* Oversized Watermark Step Number */}
      {stepNum && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-3 right-5 text-6xl sm:text-7xl font-bold font-secondary leading-none text-primary/10 group-hover:text-primary/20 transition-colors duration-300"
        >
          {stepNum}
        </span>
      )}

      <div className="relative z-10">
        {/* Top Row: Icon Badge & Step Pill */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="size-12 rounded-2xl bg-primary/15 border border-primary/40 grid place-items-center shadow-[0_8px_20px_-6px_rgba(56,189,248,0.4)] group-hover:scale-110 transition-transform duration-300 shrink-0">
            <ImageMod
              src={logo}
              alt={`${cleanTitle} icon`}
              className="size-7 object-contain"
            />
          </div>

          {stepNum && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/35 text-[11px] font-bold tracking-widest text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              Phase {stepNum}
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-bold font-secondary text-white group-hover:text-primary transition-colors leading-snug mb-2.5">
          {cleanTitle}
        </h3>

        <p className="text-sm text-text-light/80 leading-relaxed">{content}</p>
      </div>

      {/* Animated Bottom Accent Bar */}
      <div className="mt-6 pt-3 border-t border-white/10 relative">
        <div className="h-0.5 w-12 group-hover:w-full rounded-full bg-linear-to-r from-primary to-primary-light transition-all duration-500" />
      </div>
    </div>
  );
};

export default ProcessCard;
