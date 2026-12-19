import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import BusinessNeeds from "@/layouts/components/BusinessNeeds";
import CallToAction from "@/layouts/components/CallToAction";
import ComparisonRow from "@/layouts/components/ComparisonRow";
import Faq from "@/layouts/components/Faq";
import GradientBlob from "@/layouts/components/GradientBlob";
import ImageMod from "@/layouts/components/ImageMod";
import ShowcaseCard from "@/layouts/components/ShowcaseCard";
import { featuresData } from "@/data/pages";
import { servicesDirectory } from "@/data/services";
import {
  bnData,
  comparisonData,
  ctaData,
  faqData,
} from "@/data/sections";

const badgeColors = [
  "#38BDF8", // Web Development
  "#34D399", // Mobile Development
  "#F59E0B", // Cloud & DevOps
  "#937AFF", // SAP Cloud
  "#F472B6", // AI Solutions
  "#22D3EE", // Data Analytics
  "#FB7185", // Cybersecurity
  "#A3E635", // QA & Testing
];

const ServicesPage: React.FC = () => {
  return (
    <Layout title={featuresData.meta_title || "IT Services - Avenza Innovation Solutions"}>
      {/* Banner */}
      <section
        className="section-ph pt-28! lg:pt-30! xl:pt-32! pb-0! relative overflow-hidden"
        style={{ contain: "layout paint" }}
      >
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full pointer-events-none">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full"></canvas>
            </div>
          </div>
          <div className="row justify-center">
            <div className="text-center relative">
              <div
                data-reveal-hero
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-5"
              >
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                End-to-End IT Engineering
              </div>

              <h1
                data-reveal-hero
                className="mb-5 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight"
                dangerouslySetInnerHTML={{ __html: featuresData.banner.title }}
              />
              <p
                data-reveal-hero
                className="mb-7 lg:col-6 mx-auto text-base sm:text-lg text-text-light/85"
              >
                {featuresData.banner.content}
              </p>
              <div
                data-reveal-hero
                className="flex gap-4 justify-center items-center flex-wrap"
              >
                {featuresData.banner.button_primary.enable && (
                  <a
                    className="btn btn-primary"
                    href={featuresData.banner.button_primary.link}
                  >
                    {featuresData.banner.button_primary.label}
                  </a>
                )}
                {featuresData.banner.button_secondary.enable && (
                  <a
                    className="btn btn-outline"
                    href={featuresData.banner.button_secondary.link}
                  >
                    {featuresData.banner.button_secondary.label}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Auto-Scrolling Practice Ticker Band */}
        <div className="mt-10 border-y border-white/10 bg-light/35 py-3.5 overflow-hidden">
          <div className="flex items-center w-max gap-4 animate-marquee-left hover:[animation-play-state:paused]">
            {[...servicesDirectory, ...servicesDirectory].map((svc, idx) => {
              const accent =
                badgeColors[idx % servicesDirectory.length] || "#38BDF8";
              return (
                <a
                  key={`${svc.slug}-${idx}`}
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 shrink-0"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${accent} 14%, var(--color-body))`,
                    border: `1px solid color-mix(in srgb, ${accent} 45%, transparent)`,
                  }}
                >
                  <span
                    className="size-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: accent,
                      boxShadow: `0 0 8px ${accent}`,
                    }}
                  />
                  <span>{svc.badge}</span>
                  <span
                    className="text-[11px] font-semibold"
                    style={{ color: accent }}
                  >
                    {svc.statVal}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-260 -z-20"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 35%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 14%, transparent) 38%, transparent 70%)",
          }}
        ></div>
      </section>

      {/* Interactive Core Services Directory */}
      <section
        className="section py-12! xl:py-16! relative overflow-hidden border-b border-primary/20"
        style={{
          contain: "layout paint",
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 12%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 15%, var(--color-body)) 50%, var(--color-body) 100%)",
        }}
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent" />
        <div className="container">
          <div className="section-container gap-8! lg:gap-10!">
            <div data-reveal className="section-intro centralize gap-y-3!">
              <h2 className="title hasHighlight">
                Explore Our <strong>IT Service Practices</strong>
              </h2>
              <p className="subtitle">
                Select any practice below to explore deliverables, tech stack,
                and engineering workflows.
              </p>
            </div>
            {/* Unique 2-Column Horizontal Practice Index Directory */}
            <div
              data-reveal-stagger
              className="grid lg:grid-cols-2 gap-4 sm:gap-5"
            >
              {servicesDirectory.map((svc, idx) => {
                const accent =
                  badgeColors[idx % servicesDirectory.length] || "#38BDF8";
                return (
                  <a
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group relative rounded-2xl p-5 sm:p-6 bg-body/90 border border-white/12 hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 flex items-start justify-between gap-4 overflow-hidden"
                  >
                    {/* Left Icon + Index */}
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        <div
                          className="size-12 rounded-2xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accent} 16%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${accent} 42%, transparent)`,
                            color: accent,
                          }}
                        >
                          <DynamicIcon icon={svc.icon} className="text-xl" />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-white/35">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors leading-snug">
                            {svc.badge}
                          </h3>
                          <span
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
                              color: accent,
                            }}
                          >
                            {svc.statVal}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-text-light/80 leading-relaxed mb-3">
                          {svc.shortDesc}
                        </p>

                        {/* {svc.techStack && svc.techStack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {svc.techStack.slice(0, 3).map((tool, tIdx) => (
                              <span
                                key={tIdx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-white/75"
                              >
                                <span
                                  className="size-1.5 rounded-full shrink-0"
                                  style={{ backgroundColor: tool.color }}
                                />
                                {tool.name}
                              </span>
                            ))}
                          </div>
                        )} */}
                      </div>
                    </div>

                    {/* Right Arrow */}
                    <span className="size-9 rounded-full bg-white/5 border border-white/12 group-hover:bg-primary group-hover:border-primary text-white grid place-items-center shrink-0 self-center transition-all duration-300">
                      <DynamicIcon
                        icon="FaArrowRight"
                        className="text-xs transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <GradientBlob />
      </section>

      {/* Smart Platform */}
      {featuresData.smart_platform.enable && (
        <section className="section py-10! xl:py-12! relative overflow-x-clip">
          <div className="container">
            <div className="section-container gap-8! lg:gap-10!">
              <div data-reveal className="section-intro centralize gap-y-3!">
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{
                    __html: featuresData.smart_platform.title,
                  }}
                />
              </div>
              <div className="section-content">
                <div data-reveal-stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuresData.smart_platform.cards.map((card, idx) => (
                    <ShowcaseCard
                      key={idx}
                      title={card.title}
                      subtitle={card.subtitle}
                      image={card.image}
                      classNames={card.classNames}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <GradientBlob />
        </section>
      )}

      {/* Service Features */}
      {featuresData.service_features.enable &&
        featuresData.service_features.items.map((section, idx) => (
          <section
            className="section py-12! xl:py-14! relative overflow-hidden"
            style={{ contain: "layout paint" }}
            key={idx}
          >
            <div className="container">
              <div className="row g-8 items-center">
                <div
                  data-reveal
                  className={`lg:col-6 ${section.reverse ? "lg:order-2" : ""}`}
                >
                  <div className="group rounded-3xl border border-white/12 bg-linear-to-br from-light/75 to-primary/10 p-3 sm:p-4 shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--color-primary)_28%,transparent)] overflow-hidden">
                    <ImageMod
                      src={section.image}
                      alt={section.title}
                      className="w-full rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div
                  className={`lg:col-6 ${section.reverse ? "lg:order-1" : ""}`}
                >
                  <h2
                    data-reveal
                    className="title hasHighlight mb-6 lg:mb-8"
                    dangerouslySetInnerHTML={{ __html: section.title }}
                  />
                  <div data-reveal-stagger className="grid sm:grid-cols-2 gap-6">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="group border-l-2 border-primary/45 hover:border-primary pl-5 py-1.5 transition-colors duration-300"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <DynamicIcon icon={item.icon} className="text-lg text-primary shrink-0" />
                          <h3 className="text-h6 font-bold font-secondary text-white group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-sm text-text leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

      <div data-reveal>
        <BusinessNeeds bnData={bnData} />
      </div>
      <div data-reveal>
        <ComparisonRow comparisonData={comparisonData} />
      </div>
      {/* <Faq faqData={faqData} /> */}
      <div data-reveal>
        <CallToAction ctaData={ctaData} />
      </div>
    </Layout>
  );
};

export default ServicesPage;
