import React from "react";
import Layout from "@/components/Layout";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import Logo3D from "@/layouts/components/Logo3D";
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
                  <Logo3D
                    key={idx}
                    name={item.title}
                    img={imgSrc}
                    icon={item.icon}
                    color={item.class}
                    delay={idx * 0.25}
                    size="lg"
                  />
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
