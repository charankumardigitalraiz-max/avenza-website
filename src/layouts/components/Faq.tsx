import React, { useState } from "react";
import Accordion from "./Accordion";
import type { FaqSection } from "@/types";

interface FaqProps {
  faqData: FaqSection;
}

const Faq: React.FC<FaqProps> = ({ faqData }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqData?.enable) return null;

  return (
    <section
      className="section pt-12! xl:pt-14! pb-8! xl:pb-10! relative overflow-hidden"
      style={{ contain: "layout paint" }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[560px] h-[420px] rounded-full -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 122, 255, 0.14) 0%, rgba(77, 54, 208, 0.06) 48%, transparent 72%)",
        }}
      />

      <div className="container">
        <div className="section-container grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading & Direct Support Card */}
          <div className="lg:col-span-5 max-lg:text-center">
            <div className="lg:sticky lg:top-28">
              {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                FAQ &amp; Delivery Clarity
              </div> */}

              <h2
                className="title hasHighlight mb-4"
                dangerouslySetInnerHTML={{ __html: faqData.title }}
              />

              <p className="text-text-light/80 text-base leading-relaxed mb-7 max-w-md max-lg:mx-auto">
                {faqData.description}
              </p>

              {/* Premium Direct Consultation Card */}
              <div
                className="relative rounded-md border border-white/20 p-5 sm:p-6 text-left shadow-[0_22px_60px_-15px_rgba(147,122,255,0.5)] overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)",
                }}
              >
                <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-white/70 to-transparent" />
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-white/95 mb-2.5">
                  <span className="size-2 rounded-full bg-emerald-300 animate-pulse" />
                  Solutions Architects Available
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  Need a tailored technical roadmap?
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-5">
                  Talk directly with our engineering leads on architecture, SAP,
                  cloud migration, or security compliance.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={faqData.button?.link || "/contact"}
                    className="btn bg-white text-body! hover:bg-white/90 font-semibold btn-sm shadow-lg"
                  >
                    {faqData.button?.label || "Book a Discovery Call"}
                  </a>
                  <span className="text-xs text-white/90 font-medium">
                    Avg. response &lt; 4 hrs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered Interactive Accordions */}
          <div className="lg:col-span-7">
            <div className="space-y-3.5">
              {faqData.items.map((item, idx) => (
                <Accordion
                  key={idx}
                  index={idx}
                  title={item.question}
                  content={item.answer}
                  isOpen={openIndex === idx}
                  onToggle={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
