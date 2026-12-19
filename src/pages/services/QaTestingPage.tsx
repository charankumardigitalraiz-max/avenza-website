import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "qa-testing")!;

const QaTestingPage: React.FC = () => {
  return (
    <Layout title="Testing & QA Engineering - Avenza Innovation Solutions">
      {/* QA Hero + Test Benchmark Cards */}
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
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-5"
            >
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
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

            {/* 3 Elevated QA Benchmark Cards */}
            <div
              data-reveal-hero
              className="grid sm:grid-cols-3 gap-4 mb-9 text-left"
            >
              {[
                {
                  metric: service.statVal,
                  title: "Defect-Free Releases",
                  desc: service.highlights[0],
                  icon: "FaCheckDouble",
                  accent: "#3DDC84",
                },
                {
                  metric: "10k+ VUs",
                  title: "Load & Stress Bench",
                  desc: service.highlights[1],
                  icon: "FaGaugeHigh",
                  accent: "#937AFF",
                },
                {
                  metric: "WCAG 2.1",
                  title: "Cross-Device Parity",
                  desc: service.highlights[2],
                  icon: "FaUniversalAccess",
                  accent: "#38BDF8",
                },
              ].map((card, cIdx) => (
                <div
                  key={cIdx}
                  className="group relative rounded-3xl border border-white/12 bg-linear-to-b from-light/85 via-body/95 to-primary/12 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-75"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)`,
                    }}
                  />
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className="size-10 rounded-xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${card.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${card.accent} 40%, transparent)`,
                        color: card.accent,
                      }}
                    >
                      <DynamicIcon icon={card.icon} className="text-lg" />
                    </div>
                    <span
                      className="text-xs font-bold font-secondary"
                      style={{ color: card.accent }}
                    >
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-light/80 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal-hero
              className="flex gap-4 justify-center flex-wrap"
            >
              <a className="btn btn-primary" href="/contact">
                Automate Your QA Pipeline
              </a>
              <a className="btn btn-outline" href="/case-study">
                View QA Case Studies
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

      {/* Continuous Quality & Test Automation — Primary Shaded Stage */}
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
              QA Matrix
            </div>
            <h2 className="title hasHighlight">
              Continuous Quality & <strong>Test Automation</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Unique Asymmetric QA Test-Ticket Gate Cards */}
          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaCheckDouble", accent: "#3DDC84" },
                { icon: "FaCode", accent: "#F59E0B" },
                { icon: "FaGaugeHigh", accent: "#38BDF8" },
                { icon: "FaMobileScreen", accent: "#A855F7" },
                { icon: "FaUniversalAccess", accent: "#F472B6" },
                { icon: "FaClipboardCheck", accent: "#22D3EE" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-r-2xl rounded-l-md border border-white/12 border-l-4 bg-body/90 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 overflow-hidden"
                  style={{ borderLeftColor: capMeta.accent }}
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="size-11 rounded-xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 40%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      <DynamicIcon icon={capMeta.icon} className="text-lg" />
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 14%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: capMeta.accent }}
                      />
                      PASS · {cap.tag}
                    </span>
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

      {/* QA & Performance Tooling — Direct Logos */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              QA Automation Stack
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              E2E Frameworks &amp; <strong>CI Quality Gates</strong>
            </h2>
          </div>

          {/* Unique 2-Stage CI Quality Gate Pipeline with Logo3D */}
          <div
            data-reveal-stagger
            className="relative grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch"
          >
            {/* Center Gate Arrow Connector (desktop) */}
            <div className="hidden lg:grid place-items-center size-10 rounded-full bg-body border border-emerald-400/50 text-emerald-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_0_18px_rgba(52,211,153,0.4)]">
              <DynamicIcon icon="FaArrowRight" className="text-xs" />
            </div>

            {[
              {
                label: "E2E & Load Testing",
                accent: "#3DDC84",
                items: service.techStack.slice(0, 3),
              },
              {
                label: "Contracts & CI Gates",
                accent: "#38BDF8",
                items: service.techStack.slice(3, 6),
              },
            ].map((gate, gIdx) => (
              <div
                key={gIdx}
                className="rounded-3xl border border-white/12 bg-body/85 p-6 sm:p-8 flex flex-col items-center text-center justify-between"
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/12 bg-light/70 mb-7">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: gate.accent }}
                  />
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-white">
                    Gate 0{gIdx + 1} · {gate.label}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-5 w-full place-items-center">
                  {gate.items.map((tech, tIdx) => (
                    <Logo3D
                      key={tIdx}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      delay={(gIdx * 3 + tIdx) * 0.3}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QA Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              QA Workflow
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Release with <strong>Zero Regressions</strong>
            </h2>
          </div>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ProcessCard
                key={idx}
                logo="/images/value-proposition/values-icon-4.svg"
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

export default QaTestingPage;
