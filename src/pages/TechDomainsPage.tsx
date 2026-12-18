import React from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import { integrationsData } from "@/data/pages";
import { ctaData, faqData } from "@/data/sections";

const logoImageMap: Record<string, string> = {
  "React & Next.js (Web)": "/images/platforms-logo/react.svg",
  "Flutter & React Native": "/images/integrations/flutter.svg",
  "AWS Cloud & EKS": "/images/integrations/aws.svg",
  "Docker & Kubernetes": "/images/platforms-logo/docker.svg",
};

const TechDomainsPage: React.FC = () => {
  return (
    <Layout
      title={
        integrationsData.meta_title ||
        "Tools, Technologies & Domains - Avenza Innovation Solutions"
      }
    >
      {/* Page Header */}
      <section
        className="section-ph pt-28! lg:pt-30! xl:pt-32! pb-8! relative overflow-hidden"
        style={{ contain: "layout paint" }}
      >
        <div className="container relative">
          <div className="pointer-events-none absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
            </div>
          </div>

          <div className="lg:max-w-3xl mx-auto text-center relative z-10">
            <div
              data-reveal-hero
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs font-semibold uppercase tracking-widest text-primary mb-5"
            >
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              {integrationsData.title}
            </div>

            <h1
              data-reveal-hero
              className="hasHighlight mb-4 text-h3 sm:text-h2 lg:text-h1 leading-[1.1]"
              dangerouslySetInnerHTML={{
                __html: integrationsData.page_header.title,
              }}
            />

            <p
              data-reveal-hero
              className="text-base sm:text-lg text-text-light/85 max-w-2xl mx-auto leading-relaxed"
            >
              {integrationsData.description}
            </p>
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

      {/* Tech & Domains Grid — Pure Highlighted Logos Only (No Box/Card) */}
      {integrationsData.integrations.enable && (
        <section className="section pt-8! pb-12! xl:pb-16!">
          <div className="container">
            <div
              data-reveal-stagger
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-y-14"
            >
              {integrationsData.integrations.items.map((item, idx) => {
                const imgSrc = logoImageMap[item.title];
                return (
                  <div
                    key={idx}
                    style={{
                      animationDelay: `${idx * 0.15}s`,
                      perspective: "900px",
                    }}
                    className="group flex flex-col items-center text-center animate-float-icon will-change-transform"
                  >
                    {/* 3D Tilted Floating Logo + Depth Floor Shadow */}
                    <div className="relative mb-5 flex flex-col items-center justify-center">
                      <div
                        className="h-14 sm:h-16 flex items-center justify-center transition-all duration-500 ease-out transform-3d group-hover:scale-120 group-hover:-translate-y-2.5"
                        style={{
                          transform:
                            idx % 2 === 0
                              ? "rotateX(14deg) rotateY(-14deg)"
                              : "rotateX(14deg) rotateY(14deg)",
                        }}
                      >
                        <div className="transition-transform duration-500 ease-out group-hover:rotate-0 drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)] drop-shadow-[0_0_24px_rgba(147,122,255,0.55)] group-hover:drop-shadow-[0_22px_28px_rgba(147,122,255,0.85)]">
                          {imgSrc ? (
                            <img
                              src={imgSrc}
                              alt={item.title}
                              className="h-12 sm:h-14 w-auto object-contain"
                            />
                          ) : (
                            <DynamicIcon
                              icon={item.icon}
                              className={`text-5xl sm:text-[54px] ${item.class || ""}`}
                            />
                          )}
                        </div>
                      </div>

                      {/* 3D Ground Shadow Plane */}
                      <span
                        className="mt-2.5 block w-12 h-2.5 rounded-full transition-all duration-500 group-hover:w-16 group-hover:opacity-90 opacity-60"
                        style={{
                          background:
                            "radial-gradient(ellipse at center, rgba(147, 122, 255, 0.55) 0%, rgba(0, 0, 0, 0.7) 55%, transparent 75%)",
                          transform: "rotateX(70deg)",
                        }}
                      />
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-white/90 group-hover:text-white transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div data-reveal>
        <Faq faqData={faqData} />
      </div>
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default TechDomainsPage;
