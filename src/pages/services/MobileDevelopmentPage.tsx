import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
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
                  className={`group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border ${plat.featured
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
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 35%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 14%, transparent) 38%, transparent 70%)",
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

          {/* Unique Mobile App-Bezel Capabilities Grid (vertical accent rail + watermark index) */}
          <div
            data-reveal-stagger
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaApple", accent: "#E2E8F0" },
                { icon: "FaAndroid", accent: "#3DDC84" },
                { icon: "FaMobileScreen", accent: "#38BDF8" },
                { icon: "FaBolt", accent: "#F59E0B" },
                { icon: "FaLocationDot", accent: "#22D3EE" },
                { icon: "FaHeartPulse", accent: "#F472B6" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-[28px] border border-white/12 bg-linear-to-br from-light/90 via-body/95 to-primary/10 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 overflow-hidden"
                >
                  {/* Left Vertical Accent Rail */}
                  <span
                    className="pointer-events-none absolute left-0 top-7 bottom-7 w-1 rounded-r-full transition-all duration-300 group-hover:top-4 group-hover:bottom-4"
                    style={{
                      background: `linear-gradient(180deg, ${capMeta.accent}, transparent)`,
                    }}
                  />

                  {/* Large Background Watermark Number */}
                  <span className="pointer-events-none absolute -top-2 right-5 text-6xl font-extrabold font-secondary text-white/[0.04] group-hover:text-white/[0.08] transition-colors select-none">
                    0{idx + 1}
                  </span>

                  {/* Top App-Notch Pill + Icon */}
                  <div className="flex items-center justify-between gap-3 mb-6">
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

                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 14%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-secondary text-white mb-2.5 group-hover:text-primary transition-colors leading-snug">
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

      {/* Mobile Tech Ecosystem — Unique 3-Column Vertical Spine Architecture */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-12!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Mobile Ecosystem
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Native SDKs &amp; <strong>Release Tooling</strong>
            </h2>
            <p className="subtitle max-w-2xl mx-auto">
              Seamless native performance, real-time cloud sync, and automated
              App Store &amp; Google Play delivery.
            </p>
          </div>

          <div
            data-reveal-stagger
            className="grid md:grid-cols-3 gap-6 lg:gap-8"
          >
            {[
              {
                label: "Cross-Platform",
                accent: "#38BDF8",
                items: [
                  { name: "Flutter", img: "/images/integrations/flutter.svg" },
                  { name: "React Native", img: "/images/platforms-logo/react.svg" },
                  { name: "TypeScript", icon: "FaCode", color: "text-[#3178C6]" },
                  { name: "Figma UI", img: "/images/platforms-logo/figma.svg" },
                ],
              },
              {
                label: "Native SDKs",
                accent: "#937AFF",
                items: [
                  { name: "Swift iOS", icon: "FaApple", color: "text-white" },
                  { name: "Kotlin Android", icon: "FaAndroid", color: "text-[#3DDC84]" },
                  { name: "Biometrics", icon: "FaFingerprint", color: "text-sky-400" },
                  { name: "Offline Sync", icon: "FaDatabase", color: "text-emerald-400" },
                ],
              },
              {
                label: "Cloud & Release",
                accent: "#34D399",
                items: [
                  { name: "Firebase", icon: "FaFire", color: "text-[#FFCA28]" },
                  { name: "AWS Amplify", img: "/images/integrations/aws.svg" },
                  { name: "Fastlane CI", icon: "FaRocket", color: "text-primary" },
                  { name: "GitHub Actions", img: "/images/platforms-logo/github.svg" },
                ],
              },
            ].map((col, cIdx) => (
              <div
                key={cIdx}
                className="relative rounded-3xl border border-white/10 bg-linear-to-b from-light/75 via-body/95 to-primary/8 p-6 sm:p-7 flex flex-col items-center text-center"
              >
                {/* Editorial Flanking-Line Column Header */}
                <div className="flex items-center justify-center gap-3 w-full mb-7">
                  <span
                    className="h-px flex-1"
                    style={{
                      background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${col.accent} 60%, transparent))`,
                    }}
                  />
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${col.accent} 14%, var(--color-body))`,
                      borderColor: `color-mix(in srgb, ${col.accent} 45%, transparent)`,
                    }}
                  >
                    <span
                      className="size-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: col.accent,
                        boxShadow: `0 0 8px ${col.accent}`,
                      }}
                    />
                    <span
                      className="text-xs font-bold font-mono"
                      style={{ color: col.accent }}
                    >
                      0{cIdx + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                      {col.label}
                    </span>
                  </div>
                  <span
                    className="h-px flex-1"
                    style={{
                      background: `linear-gradient(270deg, transparent, color-mix(in srgb, ${col.accent} 60%, transparent))`,
                    }}
                  />
                </div>

                {/* 2x2 Connected 3D Ball Grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-7 w-full place-items-center">
                  {col.items.map((tech, tIdx) => (
                    <Logo3D
                      key={tIdx}
                      name={tech.name}
                      img={tech.img}
                      icon={tech.icon}
                      color={tech.color}
                      delay={(cIdx * 2 + tIdx) * 0.35}
                    />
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
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              App Lifecycle
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              From Prototype to <strong>Store Launch</strong>
            </h2>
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
      {/* <div data-reveal>
        <Faq faqData={faqData} />
      </div> */}
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default MobileDevelopmentPage;
