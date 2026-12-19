import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
import ProcessCard from "@/layouts/components/ProcessCard";
import { ctaData, faqData } from "@/data/sections";
import { servicesDirectory } from "@/data/services";

const service = servicesDirectory.find((s) => s.slug === "ai-solutions")!;

const AiSolutionsPage: React.FC = () => {
  return (
    <Layout title="AI & Generative AI Solutions - Avenza Innovation Solutions">
      {/* AI Neural Hero + 3-Stage RAG Pipeline */}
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

            {/* 3-Stage AI Pipeline Flow */}
            <div
              data-reveal-hero
              className="grid sm:grid-cols-3 gap-4 mb-9 text-left"
            >
              {[
                {
                  step: "Stage 01",
                  title: "Tenant-Isolated RAG",
                  desc: service.highlights[0],
                  icon: "FaDatabase",
                  accent: "#38BDF8",
                },
                {
                  step: "Stage 02",
                  title: "PII & Guardrail Layer",
                  desc: service.highlights[1],
                  icon: "FaShieldHalved",
                  accent: "#34D399",
                },
                {
                  step: "Stage 03",
                  title: "Autonomous AI Agents",
                  desc: service.highlights[2],
                  icon: "FaRobot",
                  accent: "#937AFF",
                },
              ].map((stage, sIdx) => (
                <div
                  key={sIdx}
                  className="group relative rounded-3xl border border-white/12 bg-linear-to-b from-light/85 via-body/95 to-primary/12 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px opacity-75"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${stage.accent}, transparent)`,
                    }}
                  />
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className="size-10 rounded-xl grid place-items-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${stage.accent} 16%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${stage.accent} 40%, transparent)`,
                        color: stage.accent,
                      }}
                    >
                      <DynamicIcon icon={stage.icon} className="text-lg" />
                    </div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-widest"
                      style={{ color: stage.accent }}
                    >
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-light/80 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal-hero
              className="flex gap-4 justify-center flex-wrap"
            >
              <a className="btn btn-primary" href="/contact">
                Build Your AI Solution
              </a>
              <a className="btn btn-outline" href="/case-study">
                Explore AI Case Studies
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

      {/* Enterprise AI, RAG & Agent Workflows — Primary Shaded Stage */}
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
              AI Capabilities
            </div>
            <h2 className="title hasHighlight">
              Enterprise AI, RAG & <strong>Agent Workflows</strong>
            </h2>
            <p className="subtitle">{service.shortDesc}</p>
          </div>

          {/* Unique Asymmetric Neural Bento Grid */}
          <div
            data-reveal-stagger
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
          >
            {service.capabilities.map((cap, idx) => {
              const capMeta = [
                { icon: "FaWandMagicSparkles", accent: "#38BDF8", span: "lg:col-span-7" },
                { icon: "FaRobot", accent: "#A855F7", span: "lg:col-span-5" },
                { icon: "FaMicrochip", accent: "#F59E0B", span: "lg:col-span-5" },
                { icon: "FaShieldHalved", accent: "#34D399", span: "lg:col-span-7" },
                { icon: "FaBrain", accent: "#F472B6", span: "lg:col-span-6" },
                { icon: "FaComments", accent: "#22D3EE", span: "lg:col-span-6" },
              ][idx % 6];

              return (
                <div
                  key={idx}
                  className={`group relative ${capMeta.span} rounded-3xl border border-white/12 bg-body/90 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 overflow-hidden`}
                >
                  {/* Top-Right Radial Neural Spotlight */}
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full opacity-25 group-hover:opacity-55 transition-opacity duration-500 blur-xl"
                    style={{ backgroundColor: capMeta.accent }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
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
                        className="px-3 py-1 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${capMeta.accent} 14%, transparent)`,
                          border: `1px solid color-mix(in srgb, ${capMeta.accent} 35%, transparent)`,
                          color: capMeta.accent,
                        }}
                      >
                        {cap.tag}
                      </span>
                      <span className="text-xs font-mono font-bold text-white/35">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <h3 className="relative z-10 text-lg sm:text-xl font-bold font-secondary text-white mb-2 group-hover:text-primary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="relative z-10 text-sm text-text-light/80 leading-relaxed max-w-xl">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Models, Vector DBs & LLMOps Direct Logos */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              AI &amp; LLMOps Stack
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              AI Models, Vector DBs &amp; <strong>LLMOps Stack</strong>
            </h2>
          </div>

          {/* Unique Neural Constellation 4x2 Grid */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Models &amp; Agents
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-400/35 bg-sky-400/10 text-xs font-semibold text-sky-300">
                <span className="size-1.5 rounded-full bg-sky-400" />
                Vector &amp; GPU Infra
              </span>
            </div>

            <div
              data-reveal-stagger
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 place-items-center"
            >
              {[
                { name: "FastAPI AI", img: "/images/integrations/fastapi.png" },
                { name: "Python ML", icon: "FaPython", color: "text-[#3776AB]" },
                { name: "RAG Agents", icon: "FaRobot", color: "text-primary" },
                { name: "PyTorch / Neural", icon: "FaBrain", color: "text-[#F38020]" },
                { name: "pgvector DB", icon: "FaDatabase", color: "text-[#336791]" },
                { name: "Docker GPU", img: "/images/platforms-logo/docker.svg" },
                { name: "AWS Bedrock", img: "/images/integrations/aws.svg" },
                { name: "GitHub Eval CI", img: "/images/platforms-logo/github.svg" },
              ].map((tech, idx) => (
                <Logo3D
                  key={idx}
                  name={tech.name}
                  img={tech.img}
                  icon={tech.icon}
                  color={tech.color}
                  size="lg"
                  delay={idx * 0.25}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Delivery Process */}
      <section className="section py-10! xl:py-14!">
        <div className="container">
          <div
            data-reveal
            className="section-intro centralize text-center gap-y-3! mb-10!"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              AI Rollout
            </div>
            <h2 className="title hasHighlight mx-auto text-center">
              Production <strong>AI Delivery</strong>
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

export default AiSolutionsPage;
