import React from "react";
import { useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import Badge from "@/layouts/components/Badge";
import CallToAction from "@/layouts/components/CallToAction";
import CareerApplyForm from "@/layouts/components/CareerApplyForm";
import Faq from "@/layouts/components/Faq";
import ImageMod from "@/layouts/components/ImageMod";
import { careerJobs } from "@/data/careers";
import { ctaData, faqData } from "@/data/sections";
import NotFoundPage from "./NotFoundPage";

const CareerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const job = careerJobs.find((j) => j.id === slug);

  if (!job) return <NotFoundPage />;

  const jobData = job.data;

  return (
    <Layout title={jobData.meta_title || jobData.title}>
      <section className="section-ph pb-10 relative overflow-hidden">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <Badge title={jobData.type} />
            </div>
            <h1 className="mb-4">{jobData.title}</h1>
            <p className="text-lg text-text">{jobData.description}</p>
          </div>
        </div>
      </section>

      <section className="section pt-4">
        <div className="container">
          <div className="row g-8">
            <div className="lg:col-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {jobData.job_info.map((info, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/5 border border-border/50"
                  >
                    <ImageMod
                      src={info.icon}
                      alt={info.label}
                      className="mb-2"
                    />
                    <div className="text-xs text-text-dark">{info.label}</div>
                    <div className="text-sm text-white font-semibold">
                      {info.value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="content space-y-6">
                <h2>Job Description</h2>
                <p>{job.jobDescription}</p>
                <h2>Job Responsibilities</h2>
                {job.responsibilities.map((r, idx) => (
                  <p key={idx}>
                    <strong>{r.title}</strong> {r.detail}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-5">
              <CareerApplyForm />
            </div>
          </div>
        </div>
      </section>

      <Faq faqData={faqData} />
      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default CareerDetailPage;
