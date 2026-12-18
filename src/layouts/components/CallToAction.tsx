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
      className="section pt-6! xl:pt-8! pb-12! xl:pb-16! relative overflow-hidden isolate border-y border-primary/30"
      style={{
        contain: "layout paint",
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 22%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 28%, var(--color-body)) 55%, color-mix(in srgb, var(--color-primary) 14%, var(--color-body)) 100%)",
      }}
    >
      {/* Top luminous hairline */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/85 to-transparent" />

      <div className="container py-8 sm:py-10 xl:py-2 relative">
        <div className="section-container">
          <div className="section-intro centralize gap-y-4!">
            {ctaData.badge && <Badge title={ctaData.badge} />}
            <h2
              className="title hasHighlight lg:col-8"
              dangerouslySetInnerHTML={{ __html: ctaData.title }}
            />
            <p className="subtitle text-h6-sm lg:col-6 text-text-light/85">
              {ctaData.description}
            </p>
            {ctaData.button && ctaData.button.enable && ctaData.button.link && (
              <a href={ctaData.button.link} className="btn btn-primary mt-5">
                {ctaData.button.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Soft radial primary glow */}
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 size-120 xl:size-180 rounded-full -z-10"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 42%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 18%, transparent) 45%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-96 xl:size-140 rounded-full -z-10"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 26%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-1/2 w-full overflow-hidden -z-10">
        <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
      </div>
    </section>
  );
};

export default CallToAction;
