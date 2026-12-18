import React, { useEffect, useState } from "react";
import type { TestimonialSection } from "@/types";

interface TestimonialProps {
  testimonialData: TestimonialSection;
}

const AUTO_ADVANCE_MS = 4500;

const Testimonial: React.FC<TestimonialProps> = ({ testimonialData }) => {
  const items = testimonialData?.testimonials ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused]);

  if (!testimonialData?.enable || items.length === 0) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      className="section py-12! xl:py-16! relative overflow-hidden"
      style={{ contain: "layout paint" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-[640px] h-[480px] rounded-full -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 122, 255, 0.2) 0%, rgba(77, 54, 208, 0.08) 48%, transparent 72%)",
        }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Title, Trust Metrics & Deck Controls */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Client Voices
            </div>

            <h2
              className="title hasHighlight mb-4"
              dangerouslySetInnerHTML={{ __html: testimonialData.title }}
            />

            <p className="text-text-light/80 text-base leading-relaxed mb-7 max-w-md mx-auto lg:mx-0">
              Hear directly from engineering and operations leaders who scaled
              mission-critical platforms with Avenza.
            </p>

            {/* Aggregate Rating & Retention Strip */}
            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto lg:mx-0 mb-7">
              <div className="rounded-2xl border border-white/12 bg-light/60 px-4 py-3.5 text-left">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
                  <span>★★★★★</span>
                  <span className="text-white font-bold text-sm">4.9/5</span>
                </div>
                <div className="text-xs text-text-dark">
                  Enterprise Client Rating
                </div>
              </div>
              <div className="rounded-2xl border border-white/12 bg-light/60 px-4 py-3.5 text-left">
                <div className="text-white font-bold text-lg leading-tight mb-0.5">
                  98%
                </div>
                <div className="text-xs text-text-dark">
                  Long-Term Retention
                </div>
              </div>
            </div>

            {/* Navigation Controls & Step Dots */}
            {items.length > 1 && (
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="size-10 rounded-full border border-white/15 bg-light/70 hover:bg-primary hover:border-primary text-white grid place-items-center transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="size-10 rounded-full border border-white/15 bg-light/70 hover:bg-primary hover:border-primary text-white grid place-items-center transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                {/* Progress Dots */}
                <div className="flex items-center gap-2">
                  {items.map((_, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show testimonial ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-400 cursor-pointer ${
                          isActive
                            ? "w-8 bg-primary shadow-[0_0_12px_rgba(147,122,255,0.8)]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: 3D Stacked Card Deck */}
          <div className="lg:col-span-7">
            <div className="relative min-h-[340px] sm:min-h-[320px] flex items-center">
              {items.map((item, idx) => {
                const offset = (idx - activeIndex + items.length) % items.length;
                const isFront = offset === 0;
                const isSecond = offset === 1;

                // Position each card in the 3D stack
                let transformStyle =
                  "translate3d(0, 34px, 0) scale(0.9) rotate(2deg)";
                let zIndex = 10;
                let opacity = 0.45;

                if (isFront) {
                  transformStyle =
                    "translate3d(0, 0, 0) scale(1) rotate(0deg)";
                  zIndex = 30;
                  opacity = 1;
                } else if (isSecond) {
                  transformStyle =
                    "translate3d(14px, 18px, 0) scale(0.95) rotate(1.2deg)";
                  zIndex = 20;
                  opacity = 0.72;
                }

                return (
                  <div
                    key={idx}
                    onClick={() => {
                      if (!isFront) setActiveIndex(idx);
                    }}
                    style={{
                      transform: transformStyle,
                      zIndex,
                      opacity,
                      transition:
                        "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease",
                    }}
                    className={`w-full rounded-3xl border p-6 sm:p-8 lg:p-9 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)] ${
                      isFront
                        ? "relative border-primary/50 bg-linear-to-br from-light via-body to-primary/15 shadow-[0_24px_80px_-20px_rgba(147,122,255,0.35)]"
                        : "absolute inset-x-0 top-0 border-white/12 bg-light/90 cursor-pointer hover:border-primary/40"
                    }`}
                  >
                    {/* Top luminous hairline on front card */}
                    {isFront && (
                      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
                    )}

                    {/* Card Header: Quote icon & card number */}
                    <div className="flex items-center justify-between mb-5">
                      <svg
                        width="32"
                        height="20"
                        viewBox="0 0 45 28"
                        fill="none"
                        className="text-primary"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.3955 0V10.9561H24.8691L16.5791 28H0L13.0264 0H15.3955ZM36.7109 0V10.9561H45L36.7109 28H21.3154L34.3418 0H36.7109Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-xs font-semibold text-primary">
                        0{idx + 1} / 0{items.length}
                      </span>
                    </div>

                    {/* Quote */}
                    <blockquote className="text-base sm:text-xl leading-relaxed text-white font-medium mb-7">
                      &ldquo;{item.content}&rdquo;
                    </blockquote>

                    {/* Author Footer */}
                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="size-12 rounded-full p-0.5 bg-linear-to-br from-primary to-primary-light shrink-0">
                          <img
                            src={item.poster}
                            alt={item.name}
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-text-dark mt-0.5">
                            {item.designation}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-medium text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        Verified Partner
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
