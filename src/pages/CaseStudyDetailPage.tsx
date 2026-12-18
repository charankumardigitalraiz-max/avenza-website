import React from "react";
import { useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import CallToAction from "@/layouts/components/CallToAction";
import ImageMod from "@/layouts/components/ImageMod";
import { caseStudiesList } from "@/data/caseStudies";
import { ctaData } from "@/data/sections";
import NotFoundPage from "./NotFoundPage";

const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudiesList.find((s) => s.id === slug);

  if (!study) return <NotFoundPage />;

  const studyData = study.data;

  return (
    <Layout title={studyData.meta_title || studyData.title}>
      {/* Page Header */}
      <section className="section-ph pb-8 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
            </div>
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <div className="inline-block px-4 py-1.5 bg-white text-dark rounded-lg text-sm font-medium mb-6">
              {studyData.badge}
            </div>
            <h1 className="mb-6">{studyData.title}</h1>
            <p className="text-lg text-text">{studyData.description}</p>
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

      <section className="section pt-4">
        <div className="container">
          <ImageMod
            src={studyData.image}
            alt={studyData.title}
            className="w-full rounded-3xl aspect-video object-cover mb-12"
          />

          {/* Client Info */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {studyData.client_info.map((info, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/5 border border-border/50"
              >
                <ImageMod src={info.icon} alt={info.label} className="mb-3" />
                <div className="text-sm text-text-dark">{info.label}</div>
                <div className="text-white font-semibold mt-1">
                  {info.value}
                </div>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div className="row g-8 items-center mb-16">
            <div className="lg:col-6">
              <h2 className="mb-4">{studyData.overview.title}</h2>
              <p className="text-text whitespace-pre-line leading-relaxed">
                {studyData.overview.content}
              </p>
            </div>
            <div className="lg:col-6">
              <ImageMod
                src={studyData.overview.image}
                alt={studyData.overview.title}
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Challenges */}
          <div className="p-8 md:p-12 rounded-3xl bg-light border border-border mb-16">
            <h2 className="mb-4">{studyData.challenges.title}</h2>
            <p className="text-text whitespace-pre-line leading-relaxed mb-8">
              {studyData.challenges.content}
            </p>
            <blockquote className="text-h6 text-white border-l-2 border-primary pl-6 mb-4">
              "{studyData.challenges.quote}"
            </blockquote>
            <div className="flex items-center gap-3">
              <ImageMod
                src={studyData.challenges.quote_author.avatar}
                alt={studyData.challenges.quote_author.name}
                className="size-10 rounded-full"
              />
              <div>
                <div className="text-white font-semibold">
                  {studyData.challenges.quote_author.name}
                </div>
                <div className="text-sm text-text-dark">
                  {studyData.challenges.quote_author.designation}
                </div>
              </div>
            </div>
          </div>

          {/* Solution */}
          <div className="row g-8 items-center mb-16">
            <div className="lg:col-6">
              <ImageMod
                src={studyData.solution.image}
                alt={studyData.solution.title}
                className="w-full rounded-2xl"
              />
            </div>
            <div className="lg:col-6">
              <h2 className="mb-4">{studyData.solution.title}</h2>
              <p className="text-text mb-6">{studyData.solution.content}</p>
              <ul className="green-tick-list space-y-3">
                {studyData.solution.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results */}
          <div className="p-8 md:p-12 rounded-3xl bg-primary/10 border border-primary/20">
            <h2 className="mb-4">{studyData.results.title}</h2>
            <p className="text-text whitespace-pre-line mb-8">
              {studyData.results.content}
            </p>
            <div className="grid grid-cols-3 gap-6">
              {studyData.results.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="text-h2 font-bold font-secondary text-white">
                    {metric.value}
                  </div>
                  <div className="text-sm text-text">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CaseStudyDetailPage;
