import React from "react";
import FeatureCard from "@/components/FeatureCard";
import type { OurFeaturesSection } from "@/types";

interface FeaturesProps {
  our_features: OurFeaturesSection;
}

const Features: React.FC<FeaturesProps> = ({ our_features }) => {
  return (
    <section
      className="section-box rounded-none! py-12! xl:py-12! my-4! xl:my-4! mx-0! relative isolate overflow-hidden border-t border-white/10"
      style={{ contain: "layout paint" }}
    >
      {/* Top luminous accent line */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />

      {/* Animated floating particles */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <canvas className="heroSporeCanvas w-full h-full opacity-60"></canvas>
      </div>

      {/* Moving drifting aurora orbs (radial-gradient is already soft, no blur-3xl needed) */}
      <div
        className="pointer-events-none absolute -top-24 -left-16 w-120 h-120 rounded-full -z-10 animate-float-orb-1 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 122, 255, 0.35) 0%, transparent 68%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 w-140 h-140 rounded-full -z-10 animate-float-orb-2 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(77, 54, 208, 0.4) 0%, transparent 68%)",
        }}
      />

      {/* Moving light-beam sweep */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="h-full w-1/3 animate-bg-beam opacity-20 will-change-transform"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(147, 122, 255, 0.5) 50%, transparent 100%)",
          }}
        />
      </div>

      <div className="container">
        <div className="section-container">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: our_features.title }}
            />
            <p className="subtitle">{our_features.content}</p>
          </div>
          <div className="section-content">
            {/* Mobile: Two auto-scrolling rows with identical content */}
            <div className="flex flex-col gap-4 sm:hidden -mx-4 overflow-hidden">
              <div className="flex items-stretch w-max gap-4 animate-marquee-left hover:[animation-play-state:paused] active:[animation-play-state:paused]">
                {[...our_features.items, ...our_features.items].map(
                  (item, index) => (
                    <div
                      key={`row1-${index}`}
                      className="w-[74vw] max-w-72 shrink-0"
                    >
                      <FeatureCard
                        index={index % our_features.items.length}
                        logo={item.logo}
                        title={item.title}
                        is_starred={item.is_starred}
                      />
                    </div>
                  )
                )}
              </div>

              <div className="flex items-stretch w-max gap-4 animate-marquee-right hover:[animation-play-state:paused] active:[animation-play-state:paused]">
                {[...our_features.items, ...our_features.items].map(
                  (item, index) => (
                    <div
                      key={`row2-${index}`}
                      className="w-[74vw] max-w-72 shrink-0"
                    >
                      <FeatureCard
                        index={index % our_features.items.length}
                        logo={item.logo}
                        title={item.title}
                        is_starred={item.is_starred}
                      />
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Tablet & Desktop: Bento Grid */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {our_features.items.map((item, index) => (
                <FeatureCard
                  key={index}
                  index={index}
                  logo={item.logo}
                  title={item.title}
                  is_starred={item.is_starred}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Original signature bottom purple wave glow */}
      <div className="absolute bottom-0 left-0 -z-10">
        <svg
          width="1880"
          height="706"
          viewBox="0 0 1880 706"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_feat)">
            <path
              d="M265 598.973C173.931 658.402 -22.5806 807.13 -125 857.275V910H1750C1691.94 910 1142.76 643.191 986.456 530.174C472.864 158.816 488.018 453.438 265 598.973Z"
              fill="url(#paint0_linear_feat)"
            ></path>
          </g>
          <defs>
            <filter
              id="filter0_f_feat"
              x="-475"
              y="0"
              width="2575"
              height="1260"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              ></feBlend>
              <feGaussianBlur
                stdDeviation="175"
                result="effect1"
              ></feGaussianBlur>
            </filter>
            <linearGradient
              id="paint0_linear_feat"
              x1="641.165"
              y1="334"
              x2="641.165"
              y2="909.999"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--color-primary-light)"></stop>
              <stop offset="1" stopColor="var(--color-primary)"></stop>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Features;
