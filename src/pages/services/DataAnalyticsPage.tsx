import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import ShowcaseCard from "@/layouts/components/ShowcaseCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "data-analytics")!;

const DataAnalyticsPage: React.FC = () => {
  return (
    <Layout title="Data Analytics & BI - Avenza Innovation Solutions">
      {/* Data Metrics Hero + Executive BI Visuals */}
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

          <div className="max-w-4xl mx-auto text-center relative z-10 mb-12">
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
              className="mb-8 text-base sm:text-lg text-text-light/85 max-w-2xl mx-auto leading-relaxed"
            >
              {service.heroDesc}
            </p>

            <div
              data-reveal-hero
              className="flex gap-4 justify-center flex-wrap"
            >
              <a className="btn btn-primary" href="/contact">
                Design Your Data Platform
              </a>
              <a className="btn btn-outline" href="/case-study">
                View BI Case Studies
              </a>
            </div>
          </div>

          {/* 2-Column BI Visual Showcase */}
          <div
            data-reveal-stagger
            className="grid md:grid-cols-2 gap-6 relative z-10"
          >
            <ShowcaseCard
              title="Real-Time Executive Dashboards"
              subtitle="PowerBI, Tableau & Looker telemetry unified into clear leadership KPIs."
              image="/images/features/ai-powered-graph.svg"
            />
            <ShowcaseCard
              title="Snowflake & BigQuery Warehousing"
              subtitle="Automated dbt & Airflow pipelines handling millions of rows per second."
              image="/images/features/turnover-table.svg"
            />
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

      {/* Data & BI Capabilities — Primary Shaded Stage */}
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
              Analytics Practices
            </div>
            <h2 className="title hasHighlight">
              From Raw Silos to <strong>Real-Time Insights</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Unique Telemetry Analytics Panel Cards */}
          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaChartBar", accent: "#F59E0B" },
                { icon: "FaDatabase", accent: "#38BDF8" },
                { icon: "FaGears", accent: "#A855F7" },
                { icon: "FaChartLine", accent: "#34D399" },
                { icon: "FaShieldHalved", accent: "#F472B6" },
                { icon: "FaTableColumns", accent: "#22D3EE" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-xl border border-white/12 bg-body/90 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${capMeta.accent} 14%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                          color: capMeta.accent,
                        }}
                      >
                        {cap.tag}
                      </span>
                      <div
                        className="size-10 rounded-xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${capMeta.accent} 40%, transparent)`,
                          color: capMeta.accent,
                        }}
                      >
                        <DynamicIcon icon={capMeta.icon} className="text-lg" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold font-secondary text-white mb-2 group-hover:text-primary transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-text-light/80 leading-relaxed mb-5">
                      {cap.desc}
                    </p>
                  </div>

                  {/* Bottom Telemetry Equalizer Bars + Index */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-end gap-1 h-4" aria-hidden="true">
                      {[45, 75, 55, 95, 65].map((pct, bIdx) => (
                        <span
                          key={bIdx}
                          className="w-1.5 rounded-t-sm transition-all duration-300 group-hover:opacity-100 opacity-65"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: capMeta.accent,
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-bold text-white/35">
                      KPI 0{idx + 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Warehouses & BI Stack — Direct Logos */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Data Ecosystem
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Warehouses, ETL &amp; <strong>BI Platforms</strong>
            </h2>
          </div>

          {/* Unique Single-Row Data Flow Bar (Ingest & Store -> Transform & Visualize) */}
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-8 text-xs font-mono uppercase tracking-widest text-white/60">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#38BDF8]" />
                01 Ingest &amp; Store
              </span>
              <span className="hidden sm:block h-px flex-1 bg-linear-to-r from-[#38BDF8]/60 via-primary/60 to-[#34D399]/60" />
              <span className="inline-flex items-center gap-2">
                02 Transform &amp; Visualize
                <span className="size-2 rounded-full bg-[#34D399]" />
              </span>
            </div>

            <div className="relative py-2">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-10 right-10 top-9 h-0.5 bg-linear-to-r from-[#38BDF8]/40 via-primary/50 to-[#34D399]/40 z-0"
              />
              <div
                data-reveal-stagger
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 place-items-center relative z-10"
              >
                {service.techStack.map((tech, idx) => (
                  <Logo3D
                    key={idx}
                    name={tech.name}
                    icon={tech.icon}
                    color={tech.color}
                    delay={idx * 0.25}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Data Lifecycle
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Single Source of <strong>Analytics Truth</strong>
            </h2>
          </div>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ProcessCard
                key={idx}
                logo="/images/value-proposition/values-icon-3.svg"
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

export default DataAnalyticsPage;
