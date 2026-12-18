import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import ProcessCard from "@/layouts/components/ProcessCard";
import Testimonial from "@/layouts/partials/Testimonial";
import { ctaData, faqData, testimonialData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "mobile-development")!;

const MobileDevelopmentPage: React.FC = () => {
  return (
    <Layout title="Mobile App Development - Avenza Innovation Solutions">
      {/* Centered Mobile Showcase Hero */}
      <section
        className="section-ph pt-28! lg:pt-32! pb-14! relative overflow-hidden"
        style={{ contain: "layout paint" }}
      >
        <div className="container relative">
          <div className="pointer-events-none absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full"></canvas>
            </div>
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div
              data-reveal-hero
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-5"
            >
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              {service.badge}
            </div>

            <h1
              data-reveal-hero
              className="mb-5 text-h3 sm:text-h2 lg:text-h1 hasHighlight leading-[1.1]"
              dangerouslySetInnerHTML={{ __html: service.highlightTitle }}
            />

            <p
              data-reveal-hero
              className="mb-9 text-base sm:text-lg text-text-light/85 max-w-2xl mx-auto leading-relaxed"
            >
              {service.heroDesc}
            </p>

            {/* 3 Elevated Platform Pillars */}
            <div
              data-reveal-hero
              className="grid sm:grid-cols-3 gap-4 sm:gap-5 mb-9 text-left"
            >
              {[
                {
                  icon: "FaApple",
                  accent: "#E2E8F0",
                  tag: "iOS Ecosystem",
                  title: "Native iOS (Swift)",
                  desc: "Fluid 60fps iPhone & iPad apps with Apple Pay, CoreML & FaceID.",
                  featured: false,
                },
                {
                  icon: "FaMobileScreen",
                  accent: "#54C5F8",
                  tag: "Cross-Platform",
                  title: "Flutter & React Native",
                  desc: "Single codebase engineered for rapid iOS & Android feature parity.",
                  featured: true,
                },
                {
                  icon: "FaAndroid",
                  accent: "#3DDC84",
                  tag: "Android Ecosystem",
                  title: "Native Android (Kotlin)",
                  desc: "Material You architecture tuned for global Android devices & wearables.",
                  featured: false,
                },
              ].map((plat, pIdx) => (
                <div
                  key={pIdx}
                  className={`group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border ${
                    plat.featured
                      ? "border-primary/55 bg-linear-to-b from-primary/18 via-body/95 to-primary-light/15 shadow-[0_20px_55px_-16px_rgba(147,122,255,0.38)]"
                      : "border-white/12 bg-linear-to-b from-light/85 via-body/95 to-primary/10 hover:border-primary/50"
                  }`}
                >
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${plat.accent}, transparent)`,
                    }}
                  />
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="size-11 rounded-2xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${plat.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${plat.accent} 40%, transparent)`,
                        color: plat.accent,
                      }}
                    >
                      <DynamicIcon icon={plat.icon} className="text-xl" />
                    </div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: plat.accent }}
                    >
                      {plat.tag}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-secondary text-white mb-1.5">
                    {plat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-light/80 leading-relaxed">
                    {plat.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal-hero
              className="flex gap-4 justify-center flex-wrap mb-8"
            >
              <a className="btn btn-primary" href="/contact">
                Build Your Mobile App
              </a>
              <a className="btn btn-outline" href="/case-study">
                View Mobile Case Studies
              </a>
            </div>

            {/* App Store & Release Metrics Strip */}
            <div
              data-reveal-hero
              className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs sm:text-sm text-text-dark"
            >
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-amber-400" />
                {service.statVal} Store Rating
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                99.9% Crash-Free Sessions
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-sky-400" />
                Offline Sync & Biometrics
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Automated Store CI/CD
              </span>
            </div>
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

      {/* Mobile Domain Capabilities — Primary Shaded Stage */}
      <section
        className="section py-14! xl:py-16! relative overflow-hidden border-y border-primary/25"
        style={{
          contain: "layout paint",
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 14%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 18%, var(--color-body)) 50%, color-mix(in srgb, var(--color-primary) 10%, var(--color-body)) 100%)",
        }}
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent" />

        <div className="container relative z-10">
          <div data-reveal className="section-intro centralize gap-y-3! mb-10!">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/15 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Industry Practices
            </div>
            <h2 className="title hasHighlight">
              Mobile Solutions Across <strong>Every Industry</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaApple", accent: "#E2E8F0" },
                { icon: "FaAndroid", accent: "#3DDC84" },
                { icon: "FaMobileScreen", accent: "#54C5F8" },
                { icon: "FaBolt", accent: "#F59E0B" },
                { icon: "FaLocationDot", accent: "#22D3EE" },
                { icon: "FaHeartPulse", accent: "#F472B6" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-3xl border border-white/12 bg-linear-to-b from-light/90 via-body/95 to-primary/10 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_22px_55px_-18px_rgba(147,122,255,0.42)] overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${capMeta.accent}, transparent)`,
                    }}
                  />

                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className="size-12 rounded-2xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 42%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      <DynamicIcon icon={capMeta.icon} className="text-xl" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${capMeta.accent} 14%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                          color: capMeta.accent,
                        }}
                      >
                        {cap.tag}
                      </span>
                      <span className="text-xs font-bold text-white/30">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-secondary text-white mb-2 group-hover:text-primary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-text-light/80 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Tech Ecosystem — Direct Logos in 2 Centered Rows */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Mobile Ecosystem
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              Native SDKs &{" "}
              <span className="bg-linear-to-r from-primary via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Release Tooling
              </span>
            </h2>
            <p className="text-sm sm:text-base text-text-light/80 max-w-xl">
              Seamless native performance, real-time cloud sync, and automated
              App Store & Google Play delivery.
            </p>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
          </div>

          <div data-reveal-stagger className="space-y-8 max-w-4xl mx-auto">
            {[
              {
                label: "Frameworks & SDKs",
                accent: "#54C5F8",
                items: [
                  { name: "Flutter", img: "/images/integrations/flutter.svg" },
                  { name: "React Native", img: "/images/platforms-logo/react.svg" },
                  { name: "Swift iOS", icon: "FaApple", color: "text-white" },
                  { name: "Kotlin Android", icon: "FaAndroid", color: "text-[#3DDC84]" },
                ],
              },
              {
                label: "Cloud & Release",
                accent: "#937AFF",
                items: [
                  { name: "Firebase", icon: "FaFire", color: "text-[#FFCA28]" },
                  { name: "AWS Amplify", img: "/images/integrations/aws.svg" },
                  { name: "Fastlane CI", icon: "FaRocket", color: "text-primary" },
                  { name: "GitHub Actions", img: "/images/platforms-logo/github.svg" },
                ],
              },
            ].map((row, rIdx) => (
              <div
                key={rIdx}
                className="flex flex-col items-center text-center gap-6 py-6 border-b border-white/10 last:border-b-0"
              >
                <div className="flex items-center justify-center gap-4 w-full max-w-md">
                  <span
                    className="h-px flex-1"
                    style={{
                      background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${row.accent} 55%, transparent))`,
                    }}
                  />
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className="text-xs font-bold font-mono"
                      style={{ color: row.accent }}
                    >
                      0{rIdx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-white">
                      {row.label}
                    </span>
                  </div>
                  <span
                    className="h-px flex-1"
                    style={{
                      background: `linear-gradient(270deg, transparent, color-mix(in srgb, ${row.accent} 55%, transparent))`,
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                  {row.items.map((tech, tIdx) => (
                    <div
                      key={tIdx}
                      style={{ animationDelay: `${(rIdx * 3 + tIdx) * 0.2}s` }}
                      className="group flex flex-col items-center gap-2 animate-float-icon will-change-transform transition-transform duration-300 hover:scale-110"
                    >
                      {tech.img ? (
                        <img
                          src={tech.img}
                          alt={tech.name}
                          className="h-10 sm:h-12 w-auto object-contain"
                        />
                      ) : (
                        <DynamicIcon
                          icon={tech.icon!}
                          className={`text-4xl sm:text-[42px] ${tech.color}`}
                        />
                      )}
                      <span className="text-xs font-medium text-text-light/80 group-hover:text-white transition-colors">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              App Lifecycle
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              From Prototype to{" "}
              <span className="bg-linear-to-r from-primary via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Store Launch
              </span>
            </h2>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
          </div>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ProcessCard
                key={idx}
                logo="/images/value-proposition/values-icon-1.svg"
                title={`${step.step}. ${step.title}`}
                content={step.desc}
              />
            ))}
          </div>
        </div>
      </section>

      <Testimonial testimonialData={testimonialData} />
      <div data-reveal>
        <Faq faqData={faqData} />
      </div>
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default MobileDevelopmentPage;
