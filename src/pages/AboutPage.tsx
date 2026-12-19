import React from "react";
import Layout from "@/components/Layout";
import Badge from "@/layouts/components/Badge";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import OurStory from "@/layouts/components/OurStory";
import TeamCard from "@/layouts/components/TeamCard";
import Features from "@/layouts/partials/Features";
import Testimonial from "@/layouts/partials/Testimonial";
import { aboutData } from "@/data/pages";
import {
  ctaData,
  faqData,
  ourStoryData,
  testimonialData,
} from "@/data/sections";

const AboutPage: React.FC = () => {
  return (
    <Layout title={aboutData.meta_title || "About Us - Avenza Innovation Solutions"}>
      {/* Page Header & Stats — Unified Hero Section */}
      <section className="section-ph pt-30! sm:pt-32! lg:pt-28! xl:pt-18! pb-12! lg:pb-10! relative overflow-hidden">
        <div className="container relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Heading + Mission Copy (below emblem on mobile) */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-4">
              <div className="text-center lg:text-left">
                <h1
                  data-reveal-hero
                  className="hasHighlight mb-2 text-h3 sm:text-h2 lg:text-[44px] leading-[1.12]"
                  dangerouslySetInnerHTML={{
                    __html: aboutData.page_header.title,
                  }}
                />
              </div>

              <div
                data-reveal-hero
                className="text-base sm:text-lg text-text-light/85 leading-relaxed space-y-4 text-center lg:text-left max-w-xl mx-auto lg:mx-0"
              >
                <p>
                  <strong className="text-white font-medium">
                    At Avenza Innovation Solutions, we believe technology should
                    be your strongest competitive advantage—not an operational
                    bottleneck.
                  </strong>{" "}
                  We give enterprises a single, accountable engineering partner
                  across custom web and mobile apps, SAP &amp; cloud
                  modernization, AI automation, and Zero-Trust security.
                </p>
                {ourStoryData.closing_content && (
                  <p className="text-white/95 font-medium">
                    {ourStoryData.closing_content}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Animated Avenza Brand Emblem (top on mobile) */}
            <div
              data-reveal-hero
              className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center py-2 lg:py-0"
            >
              <div className="relative size-84 sm:size-[440px] lg:size-[500px] flex items-center justify-center">
                {/* Ambient radial halo */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 24%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 8%, transparent) 45%, transparent 72%)",
                  }}
                />

                {/* Outer rotating orbital ring */}
                <div
                  className="absolute inset-2 rounded-full border border-dashed border-primary/35 animate-spin"
                  style={{ animationDuration: "38s" }}
                >
                  <span className="size-3 rounded-full bg-primary absolute -top-1.5 left-1/2 -translate-x-1/2 shadow-[0_0_14px_color-mix(in_srgb,var(--color-primary)_95%,transparent)]" />
                  <span className="size-2.5 rounded-full bg-emerald-400 absolute -bottom-1 left-1/2 -translate-x-1/2 shadow-[0_0_12px_rgba(52,211,153,0.85)]" />
                </div>

                {/* Inner counter-rotating ring */}
                <div
                  className="absolute inset-11 sm:inset-14 lg:inset-16 rounded-full border border-white/12 animate-spin"
                  style={{
                    animationDuration: "26s",
                    animationDirection: "reverse",
                  }}
                >
                  <span className="size-3 rounded-full bg-sky-400 absolute top-1/2 -left-1.5 -translate-y-1/2 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                </div>

                {/* Centerpiece Avenza Logo Medallion */}
                <div className="relative z-10 size-60 sm:size-72 lg:size-80 rounded-full border border-white/15 bg-linear-to-br from-light/90 via-body/95 to-primary/20 shadow-[0_24px_70px_-15px_color-mix(in_srgb,var(--color-primary)_50%,transparent)] flex flex-col items-center justify-center text-center p-7 sm:p-9">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-24 sm:size-28 lg:size-32 mb-4"
                  >
                    <defs>
                      <linearGradient
                        id="aboutAvenzaOrbit1"
                        x1="4"
                        y1="8"
                        x2="36"
                        y2="32"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="var(--color-primary)" />
                      </linearGradient>
                      <linearGradient
                        id="aboutAvenzaOrbit2"
                        x1="36"
                        y1="8"
                        x2="4"
                        y2="32"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="var(--color-primary)" />
                        <stop offset="100%" stopColor="var(--color-primary-light)" />
                      </linearGradient>
                    </defs>
                    <ellipse
                      cx="20"
                      cy="20"
                      rx="16"
                      ry="7.5"
                      transform="rotate(-35 20 20)"
                      stroke="url(#aboutAvenzaOrbit1)"
                      strokeWidth="2.2"
                    />
                    <ellipse
                      cx="20"
                      cy="20"
                      rx="16"
                      ry="7.5"
                      transform="rotate(35 20 20)"
                      stroke="url(#aboutAvenzaOrbit2)"
                      strokeWidth="2.2"
                    />
                    <circle cx="20" cy="20" r="3.6" fill="#FFFFFF" />
                  </svg>
                  <span className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-white font-secondary leading-none">
                    avenza
                  </span>
                  <span className="mt-2 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                    Innovative Solutions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Stats Strip */}
          {aboutData.stats.enable && (
            <div className="mt-5 lg:mt-1 pt-5 border-t border-white/15">
              <div data-reveal className="text-center mb-4">
                <p className="text-text-light/85 text-sm sm:text-base">
                  Proven engineering impact across{" "}
                  <strong className="text-white">
                    global enterprise delivery
                  </strong>
                </p>
              </div>
              <div
                data-reveal-stagger
                className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 max-w-5xl mx-auto items-center"
              >
                {aboutData.stats.items.map((stat, idx) => (
                  <div
                    key={idx}
                    className="text-center px-3 sm:px-6 lg:border-r lg:border-white/10 last:border-r-0 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="text-h3 lg:text-h2 leading-none font-bold font-secondary text-white mb-1.5">
                      {stat.value}
                    </div>
                    <p className="text-text-dark text-xs sm:text-sm font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="absolute inset-0 h-full w-full max-h-113 overflow-hidden -z-10 pointer-events-none">
            <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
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

      {/* <div data-reveal>
        <OurStory ourStoryData={ourStoryData} />
      </div> */}

      {/* Meet Our Team */}
      {aboutData.our_team.enable && (
        <section
          id="leadership"
          className="section pt-14! xl:pt-18! pb-14! xl:pb-16! relative isolate overflow-hidden border-y border-primary/25"
          style={{
            contain: "layout paint",
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 16%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 20%, var(--color-body)) 50%, color-mix(in srgb, var(--color-primary) 10%, var(--color-body)) 100%)",
          }}
        >
          {/* Top & bottom luminous primary hairlines */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />

          {/* Primary radial shade spotlight */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full -z-10"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 34%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 16%, transparent) 48%, transparent 72%)",
            }}
          />

          <div className="container">
            <div className="section-container gap-8! lg:gap-10!">
              <div data-reveal className="section-intro centralize gap-y-2!">
                {/* <Badge title={aboutData.our_team.badge} /> */}
                <h2
                  className="title hasHighlight"
                  dangerouslySetInnerHTML={{ __html: aboutData.our_team.title }}
                />
              </div>
              <div className="section-content">
                <div
                  data-reveal-stagger
                  className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6"
                >
                  {aboutData.our_team.members.map((member, idx) => (
                    <TeamCard
                      key={idx}
                      image={member.image}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* {aboutData.core_values.enable && (
        <Features our_features={aboutData.core_values} />
      )} */}

      <Testimonial testimonialData={testimonialData} />
      <div data-reveal>
        <Faq faqData={faqData} />
      </div>
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default AboutPage;
