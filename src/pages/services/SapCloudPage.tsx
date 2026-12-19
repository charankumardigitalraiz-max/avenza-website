import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "sap-cloud")!;

const SapCloudPage: React.FC = () => {
  return (
    <Layout title="SAP Cloud Services - Avenza Innovation Solutions">
      {/* SAP Enterprise Split Hero + Clean-Core Stack */}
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
                  Schedule SAP Advisory Call
                </a>
                <a className="btn btn-outline" href="/case-study">
                  View Enterprise Cases
                </a>
              </div>

              <div
                data-reveal-hero
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-text-dark"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-sky-400" />
                  Clean-Core S/4HANA
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary" />
                  SAP BTP Extensions
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Zero-Disruption Cutovers
                </span>
              </div>
            </div>

            {/* Right: 3-Layer SAP Clean-Core Architecture Stack */}
            <div data-reveal-hero className="lg:col-span-6 space-y-3.5">
              {[
                {
                  layer: "Layer 01 · Experience",
                  title: "SAP Fiori UX & Custom Portals",
                  desc: service.highlights[2],
                  icon: "FaReact",
                  accent: "#38BDF8",
                },
                {
                  layer: "Layer 02 · Innovation",
                  title: "SAP BTP Side-by-Side Extensions",
                  desc: service.highlights[1],
                  icon: "FaCubes",
                  accent: "#937AFF",
                },
                {
                  layer: "Layer 03 · Core ERP",
                  title: "Clean-Core SAP S/4HANA Cloud",
                  desc: service.highlights[0],
                  icon: "FaBuilding",
                  accent: "#34D399",
                },
              ].map((item, lIdx) => (
                <div
                  key={lIdx}
                  className="group relative rounded-3xl border border-white/12 bg-linear-to-r from-light/85 via-body/95 to-primary/12 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/55 hover:shadow-[0_18px_45px_-16px_rgba(147,122,255,0.35)] overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-1 h-2/3 rounded-r-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className="size-12 rounded-2xl grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${item.accent} 16%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${item.accent} 40%, transparent)`,
                          color: item.accent,
                        }}
                      >
                        <DynamicIcon icon={item.icon} className="text-xl" />
                      </div>
                      <div className="min-w-0">
                        <span
                          className="text-[11px] font-bold uppercase tracking-widest block mb-0.5"
                          style={{ color: item.accent }}
                        >
                          {item.layer}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-text-light/75 mt-0.5 truncate">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-white/6 border border-white/12 text-[11px] font-semibold text-white/80 shrink-0">
                      Active
                    </span>
                  </div>
                </div>
              ))}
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

      {/* Clean-Core SAP Modernization — Primary Shaded Stage */}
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
              SAP Practices
            </div>
            <h2 className="title hasHighlight">
              Clean-Core <strong>SAP Modernization</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Unique SAP Enterprise Cards with Top-Right Corner Ribbon & Bottom Accent Bar */}
          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaBuilding", accent: "#00A4EF" },
                { icon: "FaCubes", accent: "#38BDF8" },
                { icon: "FaReact", accent: "#A855F7" },
                { icon: "FaServer", accent: "#F59E0B" },
                { icon: "FaDatabase", accent: "#34D399" },
                { icon: "FaGears", accent: "#F472B6" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl border border-white/12 bg-body/90 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 overflow-hidden"
                >
                  {/* Top-Right Corner Tag Ribbon */}
                  <span
                    className="absolute top-0 right-0 px-3.5 py-1.5 rounded-bl-2xl text-[11px] font-semibold border-b border-l"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                      borderColor: `color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                      color: capMeta.accent,
                    }}
                  >
                    {cap.tag}
                  </span>

                  <div>
                    <div className="flex items-center gap-3 mb-5">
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
                      <span className="text-xs font-mono font-bold text-white/40">
                        MODULE 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-secondary text-white mb-2 group-hover:text-primary transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-text-light/80 leading-relaxed mb-6">
                      {cap.desc}
                    </p>
                  </div>

                  {/* Bottom Accent Progress Bar */}
                  <div className="h-1 w-full rounded-full bg-white/8 overflow-hidden">
                    <div
                      className="h-full w-1/3 group-hover:w-full rounded-full transition-all duration-500"
                      style={{ backgroundColor: capMeta.accent }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SAP Ecosystem Direct Logos — 2 Centered Rows */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              SAP Ecosystem
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              SAP Platforms &amp; <strong>Integration Tools</strong>
            </h2>
          </div>

          {/* Unique 2-Column Side-by-Side SAP Module Cards with Logo3D */}
          <div
            data-reveal-stagger
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {[
              {
                label: "SAP Core & BTP",
                accent: "#00A4EF",
                items: service.techStack.slice(0, 3),
              },
              {
                label: "Middleware & Data",
                accent: "#38BDF8",
                items: service.techStack.slice(3, 6),
              },
            ].map((mod, mIdx) => (
              <div
                key={mIdx}
                className="relative rounded-3xl border border-white/12 bg-linear-to-br from-light/80 via-body/95 to-primary/10 p-6 sm:p-8 flex flex-col items-center text-center overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute top-0 inset-x-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${mod.accent}, transparent)`,
                  }}
                />
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/12 bg-body/85 mb-7">
                  <span
                    className="text-xs font-bold font-mono"
                    style={{ color: mod.accent }}
                  >
                    0{mIdx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white">
                    {mod.label}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-5 w-full place-items-center">
                  {mod.items.map((tech, tIdx) => (
                    <Logo3D
                      key={tIdx}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      delay={(mIdx * 3 + tIdx) * 0.3}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAP Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Migration Roadmap
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Zero-Disruption <strong>SAP Cutover</strong>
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

export default SapCloudPage;
