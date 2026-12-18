import React from "react";
import ImageMod from "@/layouts/components/ImageMod";
import type { ComparisonRowSection } from "@/types";

interface ComparisonRowProps {
  comparisonData: ComparisonRowSection;
}

const ComparisonRow: React.FC<ComparisonRowProps> = ({ comparisonData }) => {
  if (!comparisonData?.enable) return null;

  return (
    <section className="section py-12! xl:py-16! relative isolate overflow-hidden">
      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: comparisonData.title }}
            />
          </div>
          <div className="section-content">
            {/* Mobile & Tablet: Vertical stack (rounded & centered) */}
            <div className="flex flex-col gap-y-4 lg:hidden">
              {comparisonData.items.map(({ title, outcome, price, images }, idx) => (
                <div
                  key={`mob-${idx}`}
                  className="rounded-[36px] border border-white/15 bg-light/80 p-7 flex flex-col items-center text-center justify-between gap-y-6"
                >
                  <div className="flex items-center justify-center gap-x-3">
                    <span className="size-3 rounded-full bg-primary shrink-0" />
                    <span className="font-bold text-white text-xl sm:text-2xl leading-snug">
                      {title}
                    </span>
                  </div>

                  <div className="flex items-center justify-center flex-wrap gap-5">
                    {images?.slice(0, 5).map((src: string, imgIdx: number) => (
                      <ImageMod
                        key={imgIdx}
                        src={src}
                        alt={`${title} icon`}
                        className="max-h-12 max-w-12 sm:max-h-14 sm:max-w-14 object-contain"
                      />
                    ))}
                  </div>

                  {/* <div className="bg-primary/15 border border-primary/35 px-5 py-2.5 rounded-full inline-flex items-center justify-center gap-x-2.5">
                    <svg
                      className="size-5 text-primary shrink-0"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="10"
                        cy="10"
                        r="9"
                        fill="var(--color-primary)"
                      />
                      <path
                        d="M6.5 10.2L8.8 12.5L13.8 7.5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-semibold text-white text-base sm:text-lg">
                      {outcome ?? price}
                    </span>
                  </div> */}
                </div>
              ))}
            </div>

            {/* Desktop: Full-width connected rows */}
            <div className="hidden lg:flex flex-col gap-y-5 px-4">
              {comparisonData.items.map(({ title, outcome, price, images }, idx) => (
                <div key={idx} className="group relative">
                  <div className="flex items-center justify-between w-full gap-x-6">
                    {/* Left: Capability pill */}
                    <div className="bg-body border border-white/15 group-hover:border-primary/50 px-5 w-full py-3 rounded-full flex items-center justify-start relative z-10 gap-x-3 max-w-76 transition-colors">
                      <span className="size-2 rounded-full bg-primary shrink-0" />
                      <span className="font-semibold text-white text-xl">
                        {title}
                      </span>
                    </div>

                    {/* Center: Tech icons (no background box) */}
                    <div className="flex items-center justify-start gap-5 min-w-64 relative z-10">
                      {images?.slice(0, 5).map((src: string, imgIdx: number) => (
                        <ImageMod
                          key={imgIdx}
                          src={src}
                          alt={`${title} icon`}
                          className="max-h-12 max-w-12 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      ))}
                    </div>

                    {/* Right: Outcome pill */}
                    <div className="bg-primary/15 border border-primary/35 px-5 w-full py-3 rounded-full flex items-center justify-center relative z-10 gap-x-2.5 max-w-68">
                      <svg
                        className="size-5 text-primary shrink-0"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="10"
                          cy="10"
                          r="9"
                          fill="var(--color-primary)"
                        />
                        <path
                          d="M6.5 10.2L8.8 12.5L13.8 7.5"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-semibold text-white text-lg">
                        {outcome ?? price}
                      </span>
                    </div>
                  </div>

                  {/* Desktop dashed connector line */}
                  <div className="absolute inset-0 items-center -z-10 flex">
                    <div className="border-t border-white/15 border-dashed w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 grid place-items-center size-full -z-10">
        <div className="size-140 lg:size-225 bg-radial from-primary-light/30 to-transparent from-0% to-70% rounded-full" />
      </div>
    </section>
  );
};

export default ComparisonRow;
