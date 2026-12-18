import React from "react";
import Badge from "@/layouts/components/Badge";
import ImageMod from "@/layouts/components/ImageMod";
import type { OurStorySection } from "@/types";

interface OurStoryProps {
  ourStoryData: OurStorySection;
}

const OurStory: React.FC<OurStoryProps> = ({ ourStoryData }) => {
  if (!ourStoryData?.enable) return null;

  return (
    <section
      className="section py-8! xl:py-11! relative overflow-hidden"
      style={{ contain: "layout paint" }}
    >
      {/* Subtle ambient radial glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] rounded-full -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 122, 255, 0.16) 0%, rgba(77, 54, 208, 0.08) 45%, transparent 72%)",
        }}
      />

      <div className="container">
        <div className="section-container">
          {/* Section Header */}
          <div className="section-intro centralize mb-8!">
            {ourStoryData.badge && <Badge title={ourStoryData.badge} />}
            <h2
              className="title hasHighlight lg:col-8 mx-auto"
              dangerouslySetInnerHTML={{ __html: ourStoryData.title }}
            />
          </div>

          {/* Editorial Two-Column Feature Card */}
          <div className="section-content max-w-6xl mx-auto">
            <div className="relative rounded-3xl border border-white/15 bg-linear-to-br from-light/80 via-body/95 to-primary/10 p-6 sm:p-10 lg:p-12 shadow-[0_24px_80px_-20px_rgba(77,54,208,0.25)] overflow-hidden">
              {/* Top luminous accent hairline */}
              <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/75 to-transparent" />

              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: CEO Profile + 3-Step Partnership */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  {/* CEO Card */}
                  <div className="rounded-2xl border border-white/10 bg-dark/50 p-5 flex items-center gap-4">
                    <div className="size-20 sm:size-22 rounded-2xl p-0.5 bg-linear-to-br from-primary to-primary-light shrink-0 overflow-hidden">
                      <ImageMod
                        width={180}
                        height={180}
                        className="w-full h-full rounded-[14px] object-cover object-top"
                        src={ourStoryData.ceo.image}
                        alt={ourStoryData.ceo.name}
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-primary mb-1">
                        Founder&apos;s Note
                      </span>
                      <p className="text-white font-bold text-lg leading-snug truncate">
                        {ourStoryData.ceo.name}
                      </p>
                      <p className="text-text-dark text-xs sm:text-sm leading-snug mt-0.5">
                        {ourStoryData.ceo.role}
                      </p>
                    </div>
                  </div>

                  {/* Partnership Pillars */}
                  {ourStoryData.letter_points &&
                    ourStoryData.letter_points.length > 0 && (
                      <div className="rounded-2xl border border-white/10 bg-body/60 p-5 sm:p-6">
                        <div className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
                          {ourStoryData.letter_points_title ??
                            "How we partner with you:"}
                        </div>
                        <div className="flex flex-col gap-3">
                          {ourStoryData.letter_points.map((point, idx) => {
                            const cleanText = point.replace(/^\d+\.\s*/, "");
                            return (
                              <div
                                key={idx}
                                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-light/40 px-4 py-3 transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
                              >
                                <span className="size-8 rounded-lg bg-primary/20 border border-primary/40 text-primary font-bold text-xs grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                                  0{idx + 1}
                                </span>
                                <span className="font-medium text-white text-sm sm:text-base leading-snug">
                                  {cleanText}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>

                {/* Right Column: Editorial Letter + Closing Callout */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <svg
                      width="36"
                      height="22"
                      viewBox="0 0 45 28"
                      fill="none"
                      className="text-primary/80 mb-5"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.3955 0V10.9561H24.8691L16.5791 28H0L13.0264 0H15.3955ZM36.7109 0V10.9561H45L36.7109 28H21.3154L34.3418 0H36.7109Z"
                        fill="currentColor"
                      />
                    </svg>

                    <div
                      className="text-base sm:text-lg text-text-light/90 leading-relaxed space-y-4 [&>p]:leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: ourStoryData.letter }}
                    />
                  </div>

                  {/* Closing Callout & CTA */}
                  {(ourStoryData.closing_content ||
                    (ourStoryData.button?.enable &&
                      ourStoryData.button?.link)) && (
                    <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      {ourStoryData.closing_content && (
                        <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium">
                          {ourStoryData.closing_content}
                        </p>
                      )}
                      {ourStoryData.button?.enable &&
                        ourStoryData.button?.link && (
                          <a
                            href={ourStoryData.button.link}
                            className="btn btn-primary shrink-0 self-start sm:self-center"
                          >
                            {ourStoryData.button.label}
                          </a>
                        )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
