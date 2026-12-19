import React from "react";
import ImageMod from "@/components/ImageMod";
import { markdownify } from "@/lib/utils/textConverter";

interface CallToActionProps {
  call_to_action: {
    data: {
      enable: boolean;
      image: string;
      title: string;
      description: string;
      button: {
        enable: boolean;
        label: string;
        link: string;
      };
    };
  };
}

const CallToAction: React.FC<CallToActionProps> = ({ call_to_action }) => {
  if (!call_to_action?.data?.enable) return null;

  return (
    <section
      className="relative overflow-hidden border-y border-primary/25 py-16 lg:py-20"
      style={{
        contain: "layout paint",
        background:
          "linear-gradient(180deg, var(--color-body) 0%, color-mix(in srgb, var(--color-primary) 18%, var(--color-body)) 50%, color-mix(in srgb, var(--color-primary-light) 22%, var(--color-body)) 100%)",
      }}
    >
      {/* Subtle architectural dot-grid overlay */}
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

      {/* Top & bottom luminous hairlines */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/85 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent" />

      <div className="container relative z-10">
        <div className="row g-8 items-center justify-between">
          <div className="md:col-5 lg:col-4 md:order-2 flex justify-center">
            <div className="relative p-3 rounded-3xl border border-white/12 bg-body/55 shadow-[0_24px_60px_-20px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]">
              <ImageMod
                className="w-full rounded-2xl"
                src={call_to_action.data.image}
                width={392}
                height={390}
                alt="cta-image"
                format="webp"
              />
            </div>
          </div>

          <div className="md:col-7 md:order-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-primary/35 bg-primary/15 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Start With Avenza
            </div>

            <h2
              dangerouslySetInnerHTML={{
                __html: markdownify(call_to_action.data.title) as string,
              }}
              className="hasHighlight mb-4 text-h3 sm:text-h2"
            />
            <p
              dangerouslySetInnerHTML={{
                __html: markdownify(call_to_action.data.description) as string,
              }}
              className="mb-7 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mx-auto md:mx-0"
            />

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {call_to_action.data.button.enable && (
                <a
                  className="btn btn-primary"
                  href={call_to_action.data.button.link}
                >
                  {call_to_action.data.button.label}
                </a>
              )}
              <a className="btn btn-outline" href="/services">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
