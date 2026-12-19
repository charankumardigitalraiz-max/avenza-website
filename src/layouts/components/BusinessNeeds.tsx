import React from "react";
import StepCard from "./StepCard";
import type { BusinessNeedsSection } from "@/types";

interface BusinessNeedsProps {
  bnData: BusinessNeedsSection;
}

const BusinessNeeds: React.FC<BusinessNeedsProps> = ({ bnData }) => {
  if (!bnData?.enable) return null;

  return (
    <section className="section py-12! xl:py-16! relative isolate overflow-hidden">
      <div className="container">
        <div className="section-container">
          <div data-reveal className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: bnData.title }}
            />
          </div>
          <div className="section-content">
            <div data-reveal-stagger className="flex flex-col gap-y-4 px-2 sm:px-4">
              {bnData.items.map((item, idx) => (
                <StepCard
                  key={idx}
                  image={item.image}
                  number={item.number}
                  title={item.title}
                  content={item.content}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Ambient background glow (tuned for both mobile & desktop) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute top-16 left-1/2 -translate-x-1/2 w-96 h-96 lg:top-1/2 lg:-translate-y-1/2 lg:size-225 rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 34%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 14%, transparent) 40%, transparent 72%)",
          }}
        />
        <div
          className="lg:hidden absolute bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary-light) 38%, transparent) 0%, color-mix(in srgb, var(--color-primary) 16%, transparent) 40%, transparent 72%)",
          }}
        />
      </div>
    </section>
  );
};

export default BusinessNeeds;
