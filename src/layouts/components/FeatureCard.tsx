import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface FeatureCardProps {
  index?: number;
  logo: string;
  title: string;
  is_starred: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  index = 0,
  logo,
  title,
  is_starred,
}) => {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`group relative h-full rounded-2xl p-6 sm:p-7 border transition-all duration-300 overflow-hidden hover:-translate-y-1 flex flex-col justify-between ${
        is_starred
          ? "border-primary/50 bg-linear-to-br from-primary/15 via-body/95 to-body shadow-[0_0_30px_rgba(147,122,255,0.18)]"
          : "border-white/10 bg-body/85 hover:border-primary/40 hover:shadow-[0_10px_30px_rgba(147,122,255,0.12)]"
      }`}
    >
      {/* Subtle corner glow on hover */}
      <div className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="size-12 rounded-xl bg-primary/10 border border-primary/25 grid place-items-center transition-transform duration-300 group-hover:scale-105">
            <ImageMod src={logo} alt={`${title} icon`} className="size-6" />
          </div>
          {is_starred ? (
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
              Core Focus
            </span>
          ) : (
            <span className="text-xs font-mono font-semibold text-text-dark/70 group-hover:text-primary/80 transition-colors">
              {num}
            </span>
          )}
        </div>

        <h3 className="text-h6 font-bold text-white mb-2.5 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-text leading-relaxed">
          End-to-end engineering, architecture, and dedicated support tailored to
          your roadmap.
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
