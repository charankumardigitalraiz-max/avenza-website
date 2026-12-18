import React from "react";
import Layout from "@/components/Layout";
import CallToAction from "@/layouts/components/CallToAction";
import CaseStudyCard from "@/layouts/components/CaseStudyCard";
import Testimonial from "@/layouts/partials/Testimonial";
import { caseStudiesList, caseStudyPageData } from "@/data/caseStudies";
import { ctaData, testimonialData } from "@/data/sections";

const CaseStudiesPage: React.FC = () => {
  return (
    <Layout
      title={
        caseStudyPageData.meta_title ||
        "Case Studies - Avenza Innovation Solutions"
      }
    >
      {/* Page Header */}
      <section className="section-ph pb-20 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full"></canvas>
            </div>
          </div>
          <div className="lg:max-w-4xl mx-auto text-center relative z-10">
            <h1
              className="hasHighlight mb-6"
              dangerouslySetInnerHTML={{
                __html: caseStudyPageData.page_header.title,
              }}
            />
            <p className="text-lg text-text">
              {caseStudyPageData.page_header.content}
            </p>
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        ></div>
      </section>

      {/* Case Studies List */}
      <section className="section pt-0">
        <div className="container">
          <div className="flex flex-col gap-8">
            {caseStudiesList.map((study) => (
              <CaseStudyCard
                key={study.id}
                image={study.data.thumbnail || study.data.image}
                logo={study.data.logo}
                company={study.data.company}
                badge={study.data.badge}
                title={study.data.title}
                description={study.data.description}
                stats={study.data.stats}
                href={`/case-study/${study.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      <Testimonial testimonialData={testimonialData} />
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CaseStudiesPage;
