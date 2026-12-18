import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import ComparisonRow from "@/layouts/components/ComparisonRow";
import Faq from "@/layouts/components/Faq";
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
              "radial-gradient(circle, rgba(147, 122, 255, 0.35) 0%, rgba(77, 54, 208, 0.14) 38%, transparent 70%)",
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

          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaCloud", accent: "#FF9900" },
                { icon: "FaDocker", accent: "#2496ED" },
                { icon: "FaRocket", accent: "#937AFF" },
                { icon: "FaGears", accent: "#38BDF8" },
                { icon: "FaBolt", accent: "#34D399" },
                { icon: "FaServer", accent: "#F472B6" },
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

      {/* Cloud & DevOps Direct Logo Ecosystem */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Infrastructure Stack
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              Cloud Platforms &{" "}
              <span className="bg-linear-to-r from-primary via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Automation Tooling
              </span>
            </h2>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
          </div>

          <div data-reveal-stagger className="space-y-8 max-w-4xl mx-auto">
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

      <ComparisonRow comparisonData={comparisonData} />

      {/* Cloud Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Execution Model
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              How We Modernize{" "}
              <span className="bg-linear-to-r from-primary via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Cloud Operations
              </span>
            </h2>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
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

      <div data-reveal>
        <Faq faqData={faqData} />
      </div>
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CloudDevOpsPage;
