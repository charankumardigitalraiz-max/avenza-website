import React from "react";
import Layout from "@/components/Layout";
import CallToAction from "@/layouts/components/CallToAction";
import CareerCard from "@/layouts/components/CareerCard";
import Faq from "@/layouts/components/Faq";
import GradientBlob from "@/layouts/components/GradientBlob";
import ImageMod from "@/layouts/components/ImageMod";
import ValueCard from "@/layouts/components/ValueCard";
import { careerJobs, careersPageData } from "@/data/careers";
import { ctaData, faqData } from "@/data/sections";

const CareersPage: React.FC = () => {
  return (
    <Layout
      title={
        careersPageData.meta_title ||
        "Careers - Avenza Innovation Solutions"
      }
    >
      {/* Page Header */}
      <section className="section-ph pb-10 relative">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
            </div>
          </div>
          <div className="lg:max-w-4xl mx-auto text-center relative z-10">
            <h1
              className="hasHighlight mb-0"
              dangerouslySetInnerHTML={{
                __html: careersPageData.page_header.title,
              }}
            />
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

      {/* Gallery */}
      {careersPageData.gallery?.enable && (
        <section className="section pt-8">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {careersPageData.gallery.items.map((img, idx) => (
                <div key={idx} className={img.class}>
                  <ImageMod
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What We Offer */}
      {careersPageData.what_we_offer?.enable && (
        <section className="section relative">
          <div className="container">
            <div className="section-intro centralize">
              <h2 className="title">{careersPageData.what_we_offer.title}</h2>
              <p className="subtitle">
                {careersPageData.what_we_offer.subtitle}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {careersPageData.what_we_offer.offers.map((offer, idx) => (
                <ValueCard
                  key={idx}
                  logo={offer.logo}
                  title={offer.title}
                  list={offer.list}
                />
              ))}
            </div>
          </div>
          <GradientBlob />
        </section>
      )}

      {/* Open Positions */}
      {careersPageData.open_positions?.enable && (
        <section className="section pt-0">
          <div className="container">
            <div className="section-intro centralize">
              <h2 className="title">Open Positions</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {careerJobs.map((job) => (
                <CareerCard
                  key={job.id}
                  title={job.data.title}
                  description={job.data.description}
                  type={job.data.type}
                  location={job.data.location}
                  href={`/careers/${job.id}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <Faq faqData={faqData} />
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CareersPage;
