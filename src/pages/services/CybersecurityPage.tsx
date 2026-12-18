import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import ProcessCard from "@/layouts/components/ProcessCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "cybersecurity")!;

const CybersecurityPage: React.FC = () => {
  return (
    <Layout title="Cybersecurity & VAPT - Avenza Innovation Solutions">
      {/* Zero-Trust Split Hero + Chamfered Security Posture Card */}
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
                className="mb-7 text-base sm:text-lg text-text-light/85 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                {service.heroDesc}
              </p>

              <div
                data-reveal-hero
                className="flex gap-4 flex-wrap justify-center lg:justify-start mb-7"
              >
                <a className="btn btn-primary" href="/contact">
                  Request a Security & VAPT Audit
                </a>
                <a className="btn btn-outline" href="/case-study">
                  View Security Cases
                </a>
              </div>

              <div
                data-reveal-hero
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-text-dark"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  OWASP Top 10 VAPT
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary" />
                  ISO 27001 & SOC 2
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-sky-400" />
                  24/7 SOC Monitoring
                </span>
              </div>
            </div>

            {/* Right: Chamfered Security Posture Card */}
            <div data-reveal-hero className="lg:col-span-6 relative">
              <div
                className="p-px shadow-[0_24px_70px_-20px_rgba(52,211,153,0.28)]"
                style={{
                  clipPath:
                    "polygon(26px 0%, 100% 0%, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0% 100%, 0% 26px)",
                  background:
                    "linear-gradient(135deg, rgba(52, 211, 153, 0.65) 0%, rgba(147, 122, 255, 0.45) 55%, rgba(56, 189, 248, 0.5) 100%)",
                }}
              >
                <div
                  className="bg-linear-to-br from-light/95 via-body to-primary/15 p-6 sm:p-8"
                  style={{
                    clipPath:
                      "polygon(26px 0%, 100% 0%, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0% 100%, 0% 26px)",
                  }}
                >
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 grid place-items-center">
                        <DynamicIcon icon="FaShieldHalved" className="text-lg" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">
                          Zero-Trust Security Posture
                        </div>
                        <div className="text-xs text-text-dark">
                          Continuous VAPT & Compliance
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-xs font-bold text-emerald-300">
                      {service.statVal} Critical
                    </span>
                  </div>

                  <div className="space-y-3">
                    {service.highlights.map((hl, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-body/80 border border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="size-7 rounded-lg bg-primary/20 border border-primary/40 text-primary text-xs font-bold grid place-items-center shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-medium text-white">
                            {hl}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-emerald-400 shrink-0">
                          Verified
                        </span>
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

      {/* Defense-in-Depth Security Controls — Primary Shaded Stage */}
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
              Security Controls
            </div>
            <h2 className="title hasHighlight">
              Defense-in-Depth <strong>Security Controls</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaBug", accent: "#FB7185" },
                { icon: "FaLock", accent: "#34D399" },
                { icon: "FaShieldHalved", accent: "#937AFF" },
                { icon: "FaUserShield", accent: "#38BDF8" },
                { icon: "FaKey", accent: "#F59E0B" },
                { icon: "FaEye", accent: "#22D3EE" },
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

      {/* Security Tooling — Direct Logos */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Defense Stack
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              Security &{" "}
              <span className="bg-linear-to-r from-primary via-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Compliance Tooling
              </span>
            </h2>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
          </div>

          <div data-reveal-stagger className="space-y-8 max-w-4xl mx-auto">
            {[
              {
                label: "Edge & Identity",
                accent: "#34D399",
                items: service.techStack.slice(0, 3),
              },
              {
                label: "VAPT & 24/7 SOC",
                accent: "#937AFF",
                items: service.techStack.slice(3, 6),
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
                      <DynamicIcon
                        icon={tech.icon}
                        className={`text-4xl sm:text-[42px] ${tech.color}`}
                      />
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

      {/* Security Audit Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Audit Process
            </span>
            <h2 className="text-h3 sm:text-h2 font-bold text-white leading-tight">
              Proactive{" "}
              <span className="bg-linear-to-r from-primary via-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Threat Hardening
              </span>
            </h2>
            <div className="w-20 h-1 rounded-full bg-linear-to-r from-transparent via-primary to-transparent mt-1" />
          </div>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {service.process.map((step, idx) => (
              <ProcessCard
                key={idx}
                logo="/images/icons/security.svg"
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

export default CybersecurityPage;
