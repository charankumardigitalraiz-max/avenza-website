import React from "react";
import Badge from "./Badge";
import type { CtaSection } from "@/types";

interface CallToActionProps {
  ctaData: CtaSection;
}

const CallToAction: React.FC<CallToActionProps> = ({ ctaData }) => {
  if (!ctaData?.enable) return null;

  return (
    <section
      className="section py-16! lg:py-20! relative overflow-hidden isolate border-y border-primary/25"
      style={{
        contain: "layout paint",
        background:
          "linear-gradient(180deg, var(--color-body) 0%, color-mix(in srgb, var(--color-primary) 18%, var(--color-body)) 50%, color-mix(in srgb, var(--color-primary-light) 22%, var(--color-body)) 100%)",
      }}
    >
      {/* Subtle architectural dot-grid overlay (fades cleanly at edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* Centered luminous spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 45%, color-mix(in srgb, var(--color-primary) 30%, transparent) 0%, transparent 72%)",
        }}
      />

      {/* Top & bottom luminous hairlines */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/85 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {ctaData.badge && (
            <div className="mb-4">
              <Badge title={ctaData.badge} />
            </div>
          )}

          <h2
            className="title hasHighlight text-h3 sm:text-h2 lg:text-[44px] leading-[1.12] mb-4"
            dangerouslySetInnerHTML={{ __html: ctaData.title }}
          />

          <p className="subtitle text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mb-8">
            {ctaData.description}
          </p>

          {ctaData.button && ctaData.button.enable && ctaData.button.link && (
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <a href={ctaData.button.link} className="btn btn-primary">
                {ctaData.button.label}
              </a>
              <a href="/services" className="btn btn-outline">
                Explore Services
              </a>
            </div>
          )}

          {/* Clean 3-Metric Trust Strip */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-7 border-t border-white/12 w-full max-w-xl">
            <div>
              <div className="text-base sm:text-xl font-bold text-primary font-secondary">
                &lt; 4 hrs
              </div>
              <div className="text-[11px] sm:text-xs text-white/65 mt-0.5">
                Response SLA
              </div>
            </div>
            <div className="border-x border-white/12 px-2">
              <div className="text-base sm:text-xl font-bold text-emerald-400 font-secondary">
                100%
              </div>
              <div className="text-[11px] sm:text-xs text-white/65 mt-0.5">
                NDA Protected
              </div>
            </div>
            <div>
              <div className="text-base sm:text-xl font-bold text-white font-secondary">
                Senior
              </div>
              <div className="text-[11px] sm:text-xs text-white/65 mt-0.5">
                Solutions Architects
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-1/2 w-full overflow-hidden -z-10">
        <canvas className="heroSporeCanvas w-full opacity-60"></canvas>
      </div>
    </section>
  );
};

export default CallToAction;
