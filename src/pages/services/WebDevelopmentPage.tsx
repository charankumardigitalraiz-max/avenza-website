import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "web-development")!;

const WebDevelopmentPage: React.FC = () => {
  return (
    <Layout title="Web Development - Avenza Innovation Solutions">
      {/* Split Hero: Left Copy + Right Interactive Architecture Card */}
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

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Copy */}
            <div className="lg:col-span-6 text-center lg:text-left">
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
                className="mb-7 text-base sm:text-lg text-text-light/85 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                {service.heroDesc}
              </p>

              <div
                data-reveal-hero
                className="flex gap-4 flex-wrap justify-center lg:justify-start mb-7"
              >
                <a className="btn btn-primary" href="/contact">
                  Start Your Web Project
                </a>
                <a className="btn btn-outline" href="/case-study">
                  View Case Studies
                </a>
              </div>

              {/* Trust Strip */}
              <div
                data-reveal-hero
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-text-dark"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  100/100 Lighthouse
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary" />
                  SSR & Edge Ready
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-sky-400" />
                  OWASP Hardened
                </span>
              </div>
            </div>

            {/* Right: Single Chamfered Cut-Corner Web Engineering Card */}
            <div data-reveal-hero className="lg:col-span-6 relative">
              {/* Soft ambient radial glow */}
              <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(147, 122, 255, 0.24) 0%, rgba(77, 54, 208, 0.08) 48%, transparent 72%)",
                }}
              />

              {/* Outer 1px gradient border with angled cut corners */}
              <div
                className="p-px shadow-[0_24px_70px_-20px_rgba(147,122,255,0.4)]"
                style={{
                  clipPath:
                    "polygon(28px 0%, 100% 0%, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0% 100%, 0% 28px)",
                  background:
                    "linear-gradient(135deg, rgba(147, 122, 255, 0.7) 0%, rgba(255, 255, 255, 0.14) 50%, rgba(77, 54, 208, 0.65) 100%)",
                }}
              >
                {/* Inner unified card surface with matching cut corners */}
                <div
                  className="relative bg-linear-to-br from-light/95 via-body to-primary/15 overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(28px 0%, 100% 0%, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0% 100%, 0% 28px)",
                  }}
                >
                  {/* Center intersection diamond node (desktop/tablet) */}
                  <div className="hidden sm:grid place-items-center size-7 rotate-45 bg-body border border-primary/60 shadow-[0_0_16px_rgba(147,122,255,0.65)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                    <span className="size-2 bg-primary" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2">
                    {[
                      {
                        icon: service.techStack[0]?.icon || "FaReact",
                        color: "text-sky-400",
                        tag: "Frontend & SSR",
                        metric: "100/100",
                        title: "React & Next.js Apps",
                        desc: service.highlights[0],
                        borderClass:
                          "border-b border-white/10 sm:border-r",
                      },
                      {
                        icon: service.techStack[1]?.icon || "FaNodeJs",
                        color: "text-emerald-400",
                        tag: "Backend & APIs",
                        metric: "< 15ms",
                        title: "Type-Safe Cloud APIs",
                        desc: service.highlights[1],
                        borderClass: "border-b border-white/10",
                      },
                      {
                        icon: service.techStack[2]?.icon || "FaDatabase",
                        color: "text-primary",
                        tag: "SaaS Architecture",
                        metric: "99.99%",
                        title: "Multi-Tenant Platforms",
                        desc: service.highlights[2],
                        borderClass:
                          "max-sm:border-b max-sm:border-white/10 sm:border-r sm:border-white/10",
                      },
                      {
                        icon: service.techStack[3]?.icon || "FaCode",
                        color: "text-amber-400",
                        tag: "Performance & SEO",
                        metric: "WCAG 2.1",
                        title: "Design Systems & CWV",
                        desc: service.highlights[3],
                        borderClass: "",
                      },
                    ].map((cell, idx) => (
                      <div
                        key={idx}
                        className={`group p-6 sm:p-7 transition-colors duration-300 hover:bg-primary/10 ${cell.borderClass}`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div className="size-10 rounded-xl bg-white/6 border border-white/12 grid place-items-center group-hover:scale-110 transition-transform duration-300">
                            <DynamicIcon
                              icon={cell.icon}
                              className={`text-xl ${cell.color}`}
                            />
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/35 text-[11px] font-semibold text-white">
                            {cell.metric}
                          </span>
                        </div>

                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block mb-1">
                          {cell.tag}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                          {cell.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-text-light/75 leading-relaxed">
                          {cell.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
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

      {/* Custom Web & SaaS Capabilities */}
      <section
        className="section py-14! xl:py-16! relative overflow-hidden border-y border-primary/25"
        style={{
          contain: "layout paint",
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 14%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 18%, var(--color-body)) 50%, color-mix(in srgb, var(--color-primary) 10%, var(--color-body)) 100%)",
        }}
      >
        {/* Top & bottom luminous hairlines */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent" />

        <div className="container relative z-10">
          <div data-reveal className="section-intro centralize gap-y-3! mb-10!">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/15 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Core Capabilities
            </div>
            <h2 className="title hasHighlight">
              Custom Web & <strong>SaaS Capabilities</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Separated Chamfered Cut-Corner Cards Grid */}
          <div
            data-reveal-stagger
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaLaptopCode", accent: "#38BDF8" },
                { icon: "FaLayerGroup", accent: "#937AFF" },
                { icon: "FaGlobe", accent: "#34D399" },
                { icon: "FaBagShopping", accent: "#F59E0B" },
                { icon: "FaCubes", accent: "#F472B6" },
                { icon: "FaRocket", accent: "#22D3EE" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group p-px transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    clipPath:
                      "polygon(22px 0%, 100% 0%, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0% 100%, 0% 22px)",
                    background: `linear-gradient(135deg, color-mix(in srgb, ${capMeta.accent} 55%, transparent) 0%, rgba(255, 255, 255, 0.12) 50%, color-mix(in srgb, var(--color-primary-light) 55%, transparent) 100%)`,
                  }}
                >
                  <div
                    className="h-full bg-linear-to-br from-light/95 via-body to-primary/12 p-6 sm:p-7 transition-colors duration-300 group-hover:bg-primary/10"
                    style={{
                      clipPath:
                        "polygon(22px 0%, 100% 0%, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0% 100%, 0% 22px)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className="size-12 rounded-2xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${capMeta.accent} 42%, transparent)`,
                          color: capMeta.accent,
                          boxShadow: `0 8px 20px -6px color-mix(in srgb, ${capMeta.accent} 40%, transparent)`,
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

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-text-light/80 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Web Tech Stack — Split Left Title + Right 3 Rows (Frontend, Backend, Database) */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Vertically Centered Title, Copy & Stack Summary */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <div data-reveal className="flex flex-col items-center lg:items-start">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                  <span className="size-2 rounded-full bg-primary animate-pulse" />
                  Technology Stack
                </div>
                <h2 className="title hasHighlight mb-4">
                  Web Frameworks & <strong>API Ecosystem</strong>
                </h2>
                <p className="text-sm sm:text-base text-text-light/80 leading-relaxed mb-6 max-w-md">
                  Production-proven frontend interfaces, scalable backend
                  runtimes, and resilient SQL/NoSQL databases engineered for
                  enterprise speed.
                </p>

                {/* 3-Layer Stack Indicator */}
                <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-linear-to-br from-light/85 via-body/95 to-primary/10 p-4 space-y-3 text-left">
                  <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                      Full-Stack Web, API &amp; Cloud DB Ready
                    </span>
                    <span className="text-[11px] font-mono text-primary">3 Layers</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[11px] font-medium">
                    <div className="flex items-center gap-1.5 text-sky-300">
                      <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                      Frontend
                    </div>
                    <div className="flex items-center gap-1.5 text-violet-300">
                      <span className="size-1.5 rounded-full bg-[#937AFF]" />
                      Backend
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-300">
                      <span className="size-1.5 rounded-full bg-[#34D399]" />
                      Database
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 3 Stack Rows */}
            <div className="lg:col-span-8 space-y-6">
              {[
                {
                  label: "Frontend",
                  accent: "#38BDF8",
                  items: [
                    { name: "React", img: "/images/platforms-logo/react.svg" },
                    { name: "Next.js", img: "/images/integrations/nextjs.svg" },
                    { name: "TypeScript", icon: "FaCode", color: "text-[#3178C6]" },
                    { name: "HTML5 & CSS3", icon: "FaHtml5", color: "text-[#E34F26]" },
                    { name: "Figma UI", img: "/images/platforms-logo/figma.svg" },
                  ],
                },
                {
                  label: "Backend",
                  accent: "#937AFF",
                  items: [
                    { name: "Node.js", icon: "FaNodeJs", color: "text-[#339933]" },
                    { name: "Laravel", icon: "FaLaravel", color: "text-[#FF2D20]" },
                    { name: "PHP", icon: "FaPhp", color: "text-[#777BB4]" },
                    { name: "FastAPI", img: "/images/integrations/fastapi.png" },
                    { name: "Python", icon: "FaPython", color: "text-[#3776AB]" },
                    { name: "Docker", img: "/images/platforms-logo/docker.svg" },
                  ],
                },
                {
                  label: "Database",
                  accent: "#34D399",
                  items: [
                    { name: "MongoDB", icon: "FaLeaf", color: "text-[#47A248]" },
                    { name: "PostgreSQL", icon: "FaDatabase", color: "text-[#336791]" },
                    { name: "MySQL", icon: "FaServer", color: "text-[#4479A1]" },
                    { name: "Redis", icon: "FaBolt", color: "text-[#DC382D]" },
                    { name: "AWS Cloud DB", img: "/images/integrations/aws.svg" },
                  ],
                },
              ].map((row, rIdx) => (
                <div
                  key={rIdx}
                  className="flex flex-col gap-3 pb-7 last:border-b-0 last:pb-0"
                >
                  {/* Row Category Label */}
                  <div data-reveal className="flex items-center gap-2.5 w-full">
                    <span
                      className="text-xs font-bold font-mono"
                      style={{ color: row.accent }}
                    >
                      0{rIdx + 1}
                    </span>
                    <span className="text-sm font-bold uppercase tracking-[0.22em] text-white shrink-0">
                      {row.label}
                    </span>
                  </div>

                  {/* Direct Logos Connected by Continuous Wave Line */}
                  <div className="relative w-full py-2">
                    {/* Continuous Smooth SVG Wave Line connecting the logos */}
                    <svg
                      viewBox="0 0 800 44"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute left-4 right-4 top-2 w-[calc(100%-2rem)] h-11 z-0"
                    >
                      <defs>
                        <linearGradient
                          id={`chainWaveGrad-${rIdx}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor={row.accent} stopOpacity="0" />
                          <stop offset="12%" stopColor={row.accent} stopOpacity="0.65" />
                          <stop offset="88%" stopColor={row.accent} stopOpacity="0.65" />
                          <stop offset="100%" stopColor={row.accent} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 22 Q 66 4, 133 22 T 266 22 T 400 22 T 533 22 T 666 22 T 800 22"
                        stroke={`url(#chainWaveGrad-${rIdx})`}
                        strokeWidth="2"
                      />
                    </svg>

                    <div
                      data-reveal-stagger
                      className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-6 gap-x-4 gap-y-6 w-full relative z-10"
                    >
                      {row.items.map((tech, tIdx) => (
                        <Logo3D
                          key={tIdx}
                          name={tech.name}
                          img={tech.img}
                          icon={tech.icon}
                          color={tech.color}
                          delay={(rIdx * 3 + tIdx) * 0.35}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div data-reveal className="section-intro centralize text-center gap-y-3! mb-10!">
            <h2 className="title hasHighlight mx-auto text-center">
              How We Ship <strong>Web Platforms</strong>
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

      {/* <div data-reveal>
        <Faq faqData={faqData} />
      </div> */}
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default WebDevelopmentPage;
