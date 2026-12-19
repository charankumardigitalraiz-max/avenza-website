import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import ComparisonRow from "@/layouts/components/ComparisonRow";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import { comparisonData, ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "cloud-devops")!;

const CloudDevOpsPage: React.FC = () => {
  return (
    <Layout title="Cloud & DevOps Engineering - Avenza Innovation Solutions">
      {/* Cloud Hero with SLA Metrics Bar */}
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

          <div className="max-w-4xl mx-auto text-center relative z-10">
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

            {/* 3 Elevated SLA Metric Cards */}
            <div
              data-reveal-hero
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-9"
            >
              {[
                {
                  val: "99.99%",
                  label: "Production Uptime SLA",
                  accent: "#937AFF",
                },
                {
                  val: "35%+",
                  label: "Average FinOps Savings",
                  accent: "#34D399",
                },
                {
                  val: "Zero",
                  label: "Downtime Blue/Green CI/CD",
                  accent: "#38BDF8",
                },
              ].map((stat, sIdx) => (
                <div
                  key={sIdx}
                  className="group relative p-5 rounded-3xl border border-white/12 bg-linear-to-b from-light/85 via-body/95 to-primary/10 hover:border-primary/55 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-75"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${stat.accent}, transparent)`,
                    }}
                  />
                  <div
                    className="text-2xl sm:text-3xl font-bold font-secondary"
                    style={{ color: stat.accent }}
                  >
                    {stat.val}
                  </div>
                  <div className="text-xs text-text-light/80 mt-1 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-reveal-hero
              className="flex gap-4 justify-center flex-wrap"
            >
              <a className="btn btn-primary" href="/contact">
                Audit Your Cloud Infrastructure
              </a>
              <a className="btn btn-outline" href="/case-study">
                View Cloud Case Studies
              </a>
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

      {/* Multi-Cloud & DevSecOps Capabilities — Primary Shaded Stage */}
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
              Cloud Capabilities
            </div>
            <h2 className="title hasHighlight">
              Multi-Cloud & <strong>DevSecOps Automation</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Unique 2-Column Infrastructure Blueprint Cards with Corner Brackets */}
          <div
            data-reveal-stagger
            className="grid md:grid-cols-2 gap-5 lg:gap-6"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaCloud", accent: "#FF9900" },
                { icon: "FaDocker", accent: "#2496ED" },
                { icon: "FaRocket", accent: "#38BDF8" },
                { icon: "FaGears", accent: "#A855F7" },
                { icon: "FaBolt", accent: "#34D399" },
                { icon: "FaServer", accent: "#F472B6" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl border border-white/12 bg-body/85 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/55 overflow-hidden"
                >
                  {/* Top-left & Bottom-right Blueprint L-Brackets */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 rounded-tl-2xl opacity-75 group-hover:w-7 group-hover:h-7 transition-all duration-300"
                    style={{ borderColor: capMeta.accent }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 rounded-br-2xl opacity-75 group-hover:w-7 group-hover:h-7 transition-all duration-300"
                    style={{ borderColor: capMeta.accent }}
                  />

                  {/* Top Node Status Strip */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-widest text-white/60">
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: capMeta.accent }}
                      />
                      NODE 0{idx + 1}
                    </span>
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
                  </div>

                  {/* Side-by-Side Icon + Content */}
                  <div className="flex items-start gap-4">
                    <div
                      className="size-12 rounded-xl grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 15%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 40%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      <DynamicIcon icon={capMeta.icon} className="text-xl" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold font-secondary text-white mb-1.5 group-hover:text-primary transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-text-light/80 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cloud & DevOps Unified Topology Panel */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Infrastructure Stack
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Cloud Platforms &amp; <strong>Automation Tooling</strong>
            </h2>
          </div>

          <div
            data-reveal-stagger
            className="max-w-5xl mx-auto rounded-3xl border border-white/12 bg-linear-to-b from-light/70 via-body/95 to-primary/8 p-6 sm:p-10 space-y-8 relative overflow-hidden"
          >
            {[
              {
                label: "Cloud Providers",
                accent: "#FF9900",
                items: [
                  { name: "AWS Cloud", img: "/images/integrations/aws.svg" },
                  { name: "Microsoft Azure", icon: "FaMicrosoft", color: "text-[#00A4EF]" },
                  { name: "Google Cloud", icon: "FaGoogle", color: "text-[#4285F4]" },
                  { name: "Ubuntu Linux", img: "/images/platforms-logo/ubuntu.svg" },
                ],
              },
              {
                label: "Containers & CI/CD",
                accent: "#38BDF8",
                items: [
                  { name: "Docker", img: "/images/platforms-logo/docker.svg" },
                  { name: "Kubernetes", icon: "FaCubes", color: "text-[#326CE5]" },
                  { name: "GitHub Actions", img: "/images/platforms-logo/github.svg" },
                  { name: "Terraform IaC", icon: "FaGears", color: "text-primary" },
                ],
              },
            ].map((row, rIdx) => (
              <div
                key={rIdx}
                className="relative flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 pb-8 border-b border-white/10 last:border-b-0 last:pb-0"
              >
                {/* Left Stage Tag */}
                <div className="lg:w-56 shrink-0 flex items-center justify-center lg:justify-start gap-3">
                  <span
                    className="size-8 rounded-lg grid place-items-center text-xs font-mono font-bold border"
                    style={{
                      color: row.accent,
                      borderColor: `color-mix(in srgb, ${row.accent} 45%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${row.accent} 14%, transparent)`,
                    }}
                  >
                    0{rIdx + 1}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.18em] text-white">
                    {row.label}
                  </span>
                </div>

                {/* Right Connected Bus + 3D Balls */}
                <div className="relative flex-1">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute left-8 right-8 top-8 border-t border-dashed border-white/20 z-0"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 relative z-10 place-items-center">
                    {row.items.map((tech, tIdx) => (
                      <Logo3D
                        key={tIdx}
                        name={tech.name}
                        img={tech.img}
                        icon={tech.icon}
                        color={tech.color}
                        delay={(rIdx * 3 + tIdx) * 0.3}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ComparisonRow comparisonData={comparisonData} />

      {/* Cloud Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Execution Model
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              How We Modernize <strong>Cloud Operations</strong>
            </h2>
          </div>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ProcessCard
                key={idx}
                logo="/images/value-proposition/values-icon-2.svg"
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

export default CloudDevOpsPage;
