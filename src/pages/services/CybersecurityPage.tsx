import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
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
                    "linear-gradient(135deg, rgba(52, 211, 153, 0.65) 0%, color-mix(in srgb, var(--color-primary) 45%, transparent) 55%, rgba(56, 189, 248, 0.5) 100%)",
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
              "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 35%, transparent) 0%, color-mix(in srgb, var(--color-primary-light) 14%, transparent) 38%, transparent 70%)",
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

          {/* Unique Zero-Trust Clearance Cards with Header Bar & Double-Ring Icon */}
          <div
            data-reveal-stagger
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaBug", accent: "#FB7185" },
                { icon: "FaLock", accent: "#34D399" },
                { icon: "FaShieldHalved", accent: "#38BDF8" },
                { icon: "FaUserShield", accent: "#A855F7" },
                { icon: "FaKey", accent: "#F59E0B" },
                { icon: "FaEye", accent: "#22D3EE" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl border border-white/12 bg-body/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/50 overflow-hidden"
                >
                  {/* Top Clearance Strip */}
                  <div className="flex items-center justify-between px-6 py-3 bg-white/[0.03] border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-white/60">
                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LAYER 0{idx + 1}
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

                  <div className="p-6 sm:p-7">
                    <div
                      className="size-12 rounded-full grid place-items-center mb-5 ring-1 ring-offset-2 ring-offset-body transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${capMeta.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${capMeta.accent} 45%, transparent)`,
                        color: capMeta.accent,
                      }}
                    >
                      <DynamicIcon icon={capMeta.icon} className="text-xl" />
                    </div>

                    <h3 className="text-lg font-bold font-secondary text-white mb-2 group-hover:text-emerald-300 transition-colors">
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

      {/* Security Tooling — Direct Logos */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Defense Stack
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Security &amp; <strong>Compliance Tooling</strong>
            </h2>
          </div>

          {/* Unique Horizontal Defense Perimeter Bands with Logo3D */}
          <div data-reveal-stagger className="space-y-5 max-w-5xl mx-auto">
            {[
              {
                label: "Edge & Identity",
                sub: "Zero-Trust perimeter, WAF & IAM governance",
                accent: "#34D399",
                items: service.techStack.slice(0, 3),
              },
              {
                label: "VAPT & 24/7 SOC",
                sub: "Automated penetration testing & SIEM telemetry",
                accent: "#38BDF8",
                items: service.techStack.slice(3, 6),
              },
            ].map((band, bIdx) => (
              <div
                key={bIdx}
                className="rounded-2xl border border-white/12 bg-body/85 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              >
                <div className="text-center lg:text-left lg:max-w-xs">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest mb-1.5" style={{ color: band.accent }}>
                    <span className="size-2 rounded-full" style={{ backgroundColor: band.accent }} />
                    Zone 0{bIdx + 1}
                  </div>
                  <h3 className="text-xl font-bold font-secondary text-white mb-1">
                    {band.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-dark">
                    {band.sub}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6 sm:gap-10 place-items-center">
                  {band.items.map((tech, tIdx) => (
                    <Logo3D
                      key={tIdx}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      delay={(bIdx * 3 + tIdx) * 0.3}
                    />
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
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              Audit Process
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Proactive <strong>Threat Hardening</strong>
            </h2>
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

      {/* <div data-reveal>
        <Faq faqData={faqData} />
      </div> */}
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CybersecurityPage;
