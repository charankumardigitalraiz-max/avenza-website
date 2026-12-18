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
                badgeColors[idx % servicesDirectory.length] || "#937AFF";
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
              "radial-gradient(circle, rgba(147, 122, 255, 0.35) 0%, rgba(77, 54, 208, 0.14) 38%, transparent 70%)",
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
            <div
              data-reveal-stagger
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {servicesDirectory.map((svc, idx) => (
                <a
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group relative rounded-3xl p-6 bg-linear-to-b from-light/85 via-body/95 to-primary/10 border border-white/12 hover:border-primary/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_-18px_rgba(147,122,255,0.42)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Top luminous hairline on hover */}
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Subtle corner radial glow on hover */}
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(147, 122, 255, 0.25) 0%, transparent 70%)",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Top Row: Elevated Icon + Practice Index & Metric */}
                    <div className="flex items-start justify-between gap-2 mb-5">
                      <div className="size-12 rounded-2xl bg-linear-to-br from-primary/25 to-primary-light/20 border border-primary/40 text-white grid place-items-center shadow-[0_8px_20px_-6px_rgba(147,122,255,0.4)] group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                        <DynamicIcon icon={svc.icon} className="text-xl" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-bold tracking-widest text-white/40">
                          0{idx + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-white bg-primary/20 border border-primary/35 px-2.5 py-0.5 rounded-full">
                          {svc.statVal}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors leading-snug">
                      {svc.badge}
                    </h3>
                    <p className="text-sm text-text-light/80 leading-relaxed mb-4">
                      {svc.shortDesc}
                    </p>

                    {/* Key Tech Stack Chips */}
                    {svc.techStack && svc.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {svc.techStack.slice(0, 3).map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/6 border border-white/10 text-[11px] text-white/75"
                          >
                            <span
                              className="size-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: tool.color }}
                            />
                            {tool.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover:text-primary transition-colors">
                      Explore Practice
                    </span>
                    <span className="size-8 rounded-full bg-white/6 border border-white/12 group-hover:bg-primary group-hover:border-primary text-white grid place-items-center transition-all duration-300">
                      <span className="text-sm transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
        <GradientBlob />
      </section>

      {/* Smart Platform */}
      {featuresData.smart_platform.enable && (
        <section className="section py-10! xl:py-12! relative">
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
                  <div className="group rounded-3xl border border-white/12 bg-linear-to-br from-light/75 to-primary/10 p-3 sm:p-4 shadow-[0_20px_60px_-20px_rgba(77,54,208,0.28)] overflow-hidden">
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
                  <div data-reveal-stagger className="grid sm:grid-cols-2 gap-5">
                    {section.items.map((item, i) => (
                      <div
                        key={i}
                        className="group p-6 rounded-2xl bg-light/80 border border-white/10 hover:border-primary/45 transition-all duration-300 hover:-translate-y-1"
                      >
                        <div className="size-11 rounded-xl bg-primary/15 border border-primary/30 text-primary grid place-items-center mb-4 transition-transform duration-300 group-hover:scale-110">
                          <DynamicIcon icon={item.icon} className="text-xl" />
                        </div>
                        <h3 className="text-h6 font-bold font-secondary text-white mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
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

      <BusinessNeeds bnData={bnData} />
      <ComparisonRow comparisonData={comparisonData} />
      <Faq faqData={faqData} />
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default ServicesPage;
