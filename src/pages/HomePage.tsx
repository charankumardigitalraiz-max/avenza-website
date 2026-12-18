import React from "react";
import Layout from "@/components/Layout";
import BrandsCarousel from "@/layouts/components/BrandsCarousel";
import BusinessNeeds from "@/layouts/components/BusinessNeeds";
import CallToAction from "@/layouts/components/CallToAction";
import ComparisonRow from "@/layouts/components/ComparisonRow";
import Faq from "@/layouts/components/Faq";
import GradientBlob from "@/layouts/components/GradientBlob";
import ImageMod from "@/layouts/components/ImageMod";
import LeadGeneration from "@/layouts/components/LeadGeneration";
import OurStory from "@/layouts/components/OurStory";
import ProcessCard from "@/layouts/components/ProcessCard";
import ValueCard from "@/layouts/components/ValueCard";
import VideoShowcase from "@/layouts/components/VideoShowcase";
import Features from "@/layouts/partials/Features";
import Testimonial from "@/layouts/partials/Testimonial";
import {
  bnData,
  brandsData,
  comparisonData,
  ctaData,
  faqData,
  ourStoryData,
  testimonialData,
} from "@/data/sections";

const HomePage: React.FC = () => {
  return (
    <Layout title="Avenza Innovation Solutions — Web, Mobile, Cloud, SAP & AI Engineering">
      {/* Banner */}
      <section className="section-ph pt-28! lg:pt-32! xl:pt-36! pb-16! lg:pb-20! relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full"></canvas>
            </div>
          </div>
          <div className="row justify-center">
            <div className="mb-20 text-center relative">
              <h1 className="mb-8 lg:col-9 mx-auto text-h3 lg:text-h1 hasHighlight">
                End-to-End Web, Mobile, Cloud & AI Engineering for{" "}
                <strong>Modern Enterprises</strong>
              </h1>
              <p className="mb-10 lg:col-6 mx-auto">
                Avenza Innovation Solutions builds scalable web applications,
                native & cross-platform mobile apps, SAP & cloud
                infrastructure, cybersecurity, and AI systems — engineered for
                measurable business impact.
              </p>
              <div className="flex gap-4 justify-center items-center flex-wrap">
                <a className="btn btn-primary" href="/features">
                  Explore Our Services
                </a>
                <a className="btn btn-outline" href="/contact">
                  Book a Consultation
                </a>
              </div>
            </div>
            <div className="col-12">
              <div className="flex justify-center w-full perspective-near xl:perspective-dramatic">
                <VideoShowcase />
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        ></div>
        <div className="absolute top-0 left-0 flex flex-col gap-6 -z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="567"
            height="558"
            fill="none"
          >
            <g opacity=".5">
              <g filter="url(#a-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path
                  fill="url(#b-banner)"
                  d="M-20.527-7.51 10.182-43l259.774 233.148-13.283 15.352-277.2-213.01Z"
                ></path>
              </g>
              <g filter="url(#c-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path
                  fill="url(#d-banner)"
                  d="M-52 13.659-20.788-25l267.328 224.459-13.502 16.722-285.04-202.522Z"
                ></path>
              </g>
              <g filter="url(#e-banner)" style={{ mixBlendMode: "plus-lighter" }}>
                <path
                  fill="url(#f-banner)"
                  d="M-108.079-4.9-66.125-46l290.011 307.352-18.147 17.779-313.818-284.03Z"
                ></path>
              </g>
              <g filter="url(#g-banner)">
                <ellipse
                  cx="143"
                  cy="252.378"
                  fill="var(--color-primary-light)"
                  fillOpacity=".5"
                  rx="143"
                  ry="252.378"
                  transform="scale(-1 1) rotate(46.133 191.203 -117.756)"
                ></ellipse>
              </g>
            </g>
            <defs>
              <filter
                id="a-banner"
                width="338.484"
                height="296.5"
                x="-44.527"
                y="-67"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  result="effect1"
                  stdDeviation="12"
                ></feGaussianBlur>
              </filter>
              <filter
                id="c-banner"
                width="346.541"
                height="289.181"
                x="-76.001"
                y="-49"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  result="effect1"
                  stdDeviation="12"
                ></feGaussianBlur>
              </filter>
              <filter
                id="e-banner"
                width="379.965"
                height="373.131"
                x="-132.079"
                y="-70"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  result="effect1"
                  stdDeviation="12"
                ></feGaussianBlur>
              </filter>
              <filter
                id="g-banner"
                width="914.454"
                height="906.103"
                x="-348.178"
                y="-349.061"
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  result="effect1"
                  stdDeviation="125"
                ></feGaussianBlur>
              </filter>
              <linearGradient
                id="b-banner"
                x1="-5.173"
                x2="258.744"
                y1="-25.255"
                y2="203.106"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--color-primary)"></stop>
                <stop
                  offset="1"
                  stopColor="var(--color-primary)"
                  stopOpacity="0"
                ></stop>
              </linearGradient>
              <linearGradient
                id="d-banner"
                x1="-36.394"
                x2="235.144"
                y1="-5.671"
                y2="213.574"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--color-primary)"></stop>
                <stop
                  offset="1"
                  stopColor="var(--color-primary)"
                  stopOpacity="0"
                ></stop>
              </linearGradient>
              <linearGradient
                id="f-banner"
                x1="-87.102"
                x2="208.568"
                y1="-25.45"
                y2="276.359"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--color-primary)"></stop>
                <stop
                  offset="1"
                  stopColor="var(--color-primary)"
                  stopOpacity="0"
                ></stop>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
      <hr className="h-px bg-linear-to-r from-transparent from-10% via-white/50 to-90% to-transparent border-0" />

      {/* Main Features */}
      <section className="section py-12! xl:py-16!">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                Engineering Excellence Across{" "}
                <strong>Every Digital Layer</strong>
              </h2>
              <p className="subtitle">
                From high-converting web platforms and mobile apps to cloud
                infrastructure, AI automation, and enterprise security — we
                deliver technology built to scale.
              </p>
            </div>
            <div className="section-content">
              {/* Mobile & Tablet 2-column grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 xl:hidden">
                {[
                  "Custom Web & SaaS Platforms",
                  "iOS, Android & Flutter Apps",
                  "AWS, Azure & SAP Cloud",
                  "Generative AI & Data Analytics",
                  "Zero-Trust Security & VAPT",
                  "24/7 DevOps & SLA Support",
                ].map((text, idx) => (
                  <div
                    key={idx}
                    className="bg-light/80 border border-primary/25 rounded-xl px-3 py-3.5 flex flex-col items-center text-center gap-2 shadow-[0_4px_20px_rgba(147,122,255,0.08)]"
                  >
                    <svg
                      className="shrink-0 size-5"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="9" fill="var(--color-primary)" />
                      <path
                        d="M6.5 10.2L8.8 12.5L13.8 7.5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-semibold text-white text-sm sm:text-base leading-snug">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Desktop horizontal pill rows */}
              <div className="hidden xl:block">
                <div className="feature-items-group mb-9">
                  {[
                    "Custom Web & SaaS Platforms",
                    "iOS, Android & Flutter Apps",
                    "AWS, Azure & SAP Cloud",
                  ].map((text, idx) => (
                    <div
                      key={idx}
                      className="bg-body border border-border px-4 w-full py-2.5 rounded-full flex items-center justify-center relative z-10 gap-x-2.5"
                    >
                      <svg
                        className="shrink-0 size-5"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="10" cy="10" r="9" fill="var(--color-primary)" />
                        <path
                          d="M6.5 10.2L8.8 12.5L13.8 7.5"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-semibold text-white text-lg">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="feature-items-group">
                  {[
                    "Generative AI & Data Analytics",
                    "Zero-Trust Security & VAPT",
                    "24/7 DevOps & SLA Support",
                  ].map((text, idx) => (
                    <div
                      key={idx}
                      className="bg-body border border-border px-4 w-full py-2.5 rounded-full flex items-center justify-center relative z-10 gap-x-2.5"
                    >
                      <svg
                        className="shrink-0 size-5"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="10" cy="10" r="9" fill="var(--color-primary)" />
                        <path
                          d="M6.5 10.2L8.8 12.5L13.8 7.5"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-semibold text-white text-lg">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="section py-12! xl:py-16! relative overflow-hidden">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                What We Build & Deliver Across{" "}
                <strong>Every Technology Domain</strong>
              </h2>
              <p className="subtitle">
                From web and mobile engineering to cloud, SAP, AI, and
                cybersecurity — our specialized teams deliver reliable, scalable
                systems.
              </p>
            </div>
            <div className="section-content">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                <ValueCard
                  logo="/images/value-proposition/values-icon-1.svg"
                  title="Web & Mobile Engineering"
                  list={[
                    "Custom Web Apps & SaaS Portals",
                    "Native iOS (Swift) & Android (Kotlin)",
                    "Flutter & React Native Apps",
                  ]}
                />
                <ValueCard
                  logo="/images/value-proposition/values-icon-2.svg"
                  title="Cloud, SAP & DevOps"
                  list={[
                    "AWS, Azure & GCP Architecture",
                    "SAP S/4HANA Cloud & BTP",
                    "Kubernetes, Docker & CI/CD",
                  ]}
                />
                <ValueCard
                  logo="/images/value-proposition/values-icon-3.svg"
                  title="AI, Data & Cybersecurity"
                  list={[
                    "Generative AI, RAG & Agents",
                    "PowerBI, Tableau & Snowflake",
                    "Zero-Trust & VAPT Audits",
                  ]}
                />
                <ValueCard
                  logo="/images/value-proposition/values-icon-4.svg"
                  title="Industries & Domains"
                  list={[
                    "FinTech, Healthcare & EdTech",
                    "E-Commerce, Retail & Logistics",
                    "Enterprise SaaS & On-Demand",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
        <GradientBlob />
      </section>

      {/* Features */}
      <Features
        our_features={{
          enable: true,
          title:
            "Every IT Capability You Need to <strong>Scale with Confidence</strong>",
          content:
            "From custom web & mobile apps to SAP cloud, AI, cybersecurity, and automated QA — we cover your entire technology lifecycle.",
          items: [
            {
              logo: "/images/features-menu-icon.svg",
              title: "Web Application Development",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "Mobile App Development (iOS & Android)",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "Cloud & DevOps Engineering",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "SAP S/4HANA & BTP Services",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "AI & Generative AI Solutions",
              is_starred: true,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "Cybersecurity & VAPT Audits",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "Data Analytics & Executive BI",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "Automated Testing & QA",
              is_starred: false,
            },
            {
              logo: "/images/features-menu-icon.svg",
              title: "UI/UX & Technical SEO",
              is_starred: false,
            },
          ],
        }}
      />

      {/* Business Needs */}
      <BusinessNeeds bnData={bnData} />

      {/* Comparison */}
      <ComparisonRow comparisonData={comparisonData} />

      {/* Testimonial Quote */}
      {/* <section className="section py-12! xl:py-16! overflow-hidden">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                You Shouldn't Have to Manage Five Vendors to Build{" "}
                <strong>World-Class Software</strong>
              </h2>
            </div>
            <div className="section-content">
              <hr className="h-px bg-linear-to-r from-transparent from-5% via-white/40 to-95% to-transparent border-0" />
              <div className="relative max-w-220 mx-auto">
                <blockquote className="text-center text-h6 text-white p-6 xl:p-10 xl:px-15 border-x border-text/20">
                  "Before partnering with Avenza Innovation Solutions, our cloud
                  migrations, mobile releases, and web platforms were constantly
                  delayed across multiple contractors. Their engineering team
                  unified our stack, cut cloud spend by 38%, and doubled our
                  deployment velocity."
                </blockquote>
                <div className="size-2 bg-white absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
                <div className="size-2 bg-white absolute right-0 top-0 translate-x-1/2 -translate-y-1/2" />
                <div className="size-2 bg-white absolute left-0 bottom-0 -translate-x-1/2 translate-y-1/2" />
                <div className="size-2 bg-white absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
              </div>
              <hr className="h-px bg-linear-to-r from-transparent from-5% via-white/40 to-95% to-transparent border-0" />
            </div>
          </div>
        </div>
      </section> */}

      {/* Our Partners */}
      {/* <BrandsCarousel brandsData={brandsData} /> */}

      {/* Single Testimonial */}
      <section className="section py-12! xl:py-16! relative max-lg:overflow-hidden">
        <div className="container">
          <div className="section-container">
            <div className="section-content">
              <div className="row g-4 items-center">
                <div className="lg:col-5">
                  <div className="flex flex-col">
                    <div className="blob-message relative z-1">
                      <span className="font-bold text-primary text-2xl sm:text-3xl mr-2">
                        150+
                      </span>{" "}
                      Projects Delivered
                    </div>
                    <div className="blob-message relative z-2 lg:w-10/12">
                      <span className="font-bold text-primary text-2xl sm:text-3xl mr-2">
                        99.9%
                      </span>{" "}
                      Uptime SLA
                    </div>
                    <div className="blob-message relative z-3">
                      <span className="font-bold text-primary text-2xl sm:text-3xl mr-2">
                        10+
                      </span>{" "}
                      Core IT Domains
                    </div>
                  </div>
                </div>
                <div className="lg:col-7 max-lg:mt-10">
                  <div className="rounded-4xl corner-squircle bg-linear-to-br from-light via-light/95 to-primary/15 border border-primary/30 shadow-[0_0_40px_rgba(147,122,255,0.14)] px-7 py-10">
                    <div className="text-primary">
                      <svg
                        width="45"
                        height="28"
                        viewBox="0 0 45 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.3955 0V10.9561H24.8691L16.5791 28H0L13.0264 0H15.3955ZM36.7109 0V10.9561H45L36.7109 28H21.3154L34.3418 0H36.7109Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <blockquote className="mt-8 text-h6 text-white leading-relaxed">
                      Avenza Innovation Solutions transformed our legacy ERP into
                      a modern cloud-native web and mobile platform ahead of
                      schedule. Their architecture, security rigor, and
                      communication are unmatched.
                    </blockquote>
                    <div className="mt-10 flex items-center">
                      <div className="text-text-dark">
                        <ImageMod
                          height={50}
                          width={50}
                          className="rounded-full size-12 border border-primary/40"
                          src="/images/avatar.png"
                          alt="Ronald Richards"
                        />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-base font-primary font-semibold text-white">
                          Ronald Richards
                        </h3>
                        <p className="text-primary/90 text-sm">
                          VP of Engineering, FinCore Systems
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 lg:bottom-0 grid place-items-center size-full lg:translate-y-20 -z-10">
          <div className="size-180 xl:size-300 bg-radial from-primary-light/60 to-transparent from-0% to-70% rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-180">
            <div className="h-100 w-full overflow-hidden">
              <canvas className="heroSporeCanvas w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Growth Process */}
      {/* <section className="section-box py-14! xl:py-16! my-6! xl:my-8! max-lg:overflow-hidden bg-transparent relative isolate overflow-hidden">
        <div className="container">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                Your 3-Step Path to{" "}
                <strong className="italic">Digital Transformation</strong>
              </h2>
            </div>
            <div className="section-content">
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-16">
                <ProcessCard
                  logo="/images/value-proposition/values-icon-2.svg"
                  title="1. Discovery & Architecture"
                  content="We audit your existing systems, security posture, and business goals to design a clear, scalable technical roadmap."
                />
                <ProcessCard
                  logo="/images/value-proposition/values-icon-2.svg"
                  title="2. Agile Build & Integration"
                  content="Our dedicated web, mobile, cloud, and AI engineers ship production-ready sprints with transparent weekly demos."
                />
                <ProcessCard
                  logo="/images/value-proposition/values-icon-2.svg"
                  title="3. Deploy, Secure & Scale"
                  content="We launch with automated CI/CD, 24/7 observability, and ongoing managed IT support as your organization grows."
                />
              </div>
              <div className="flex justify-center mt-10 xl:mt-18">
                <a href="/integrations" className="btn btn-primary">
                  Explore Tech & Domains
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 -z-10">
          <svg
            className="w-full"
            viewBox="0 0 1920 1099"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M960 1.5C1224.88 1.5 1464.62 62.943 1638.08 162.205C1811.58 261.491 1918.5 398.425 1918.5 549.356C1918.5 700.287 1811.58 837.222 1638.08 936.508C1464.62 1035.77 1224.88 1097.21 960 1097.21C695.116 1097.21 455.383 1035.77 281.923 936.508C108.42 837.222 1.50012 700.287 1.5 549.356C1.5 398.425 108.42 261.491 281.923 162.205C455.383 62.943 695.116 1.5 960 1.5Z"
              fill="black"
              stroke="url(#paint0_linear_proc)"
              strokeWidth="3"
            />
            <defs>
              <linearGradient
                id="paint0_linear_proc"
                x1="960"
                y1="0"
                x2="960"
                y2="84.3521"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--color-primary-light)" />
                <stop offset="1" stopColor="var(--color-body)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-0 grid place-items-center size-full -z-10">
          <div className="size-225 bg-radial from-primary-light/30 to-transparent from-0% to-70% rounded-full" />
        </div>
      </section> */}

      {/* Our Thought / CEO Letter */}
      <OurStory ourStoryData={ourStoryData} />

      {/* Tools, Frameworks & Cloud Ecosystems */}
      <section className="section py-12! xl:py-16! relative isolate max-md:overflow-hidden">
        <div className="container-sm">
          <div className="section-container">
            <div className="section-intro centralize">
              <h2 className="title hasHighlight">
                Tools, Frameworks & <strong>Cloud Ecosystems</strong>
              </h2>
            </div>
            <div className="section-content">
              <div className="flex items-center justify-start sm:justify-center flex-nowrap overflow-x-auto sm:overflow-visible py-4 gap-6 sm:gap-8 lg:gap-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {[
                  { src: "/images/platforms-logo/react.svg", alt: "React", delay: "0s" },
                  { src: "/images/integrations/nextjs.svg", alt: "Next.js", delay: "0.4s" },
                  { src: "/images/integrations/flutter.svg", alt: "Flutter", delay: "0.8s" },
                  { src: "/images/integrations/fastapi.png", alt: "FastAPI & Python", delay: "1.2s" },
                  { src: "/images/integrations/aws.svg", alt: "AWS Cloud", delay: "1.6s" },
                  { src: "/images/platforms-logo/docker.svg", alt: "Docker", delay: "2.0s" },
                  { src: "/images/platforms-logo/github.svg", alt: "GitHub Actions", delay: "2.4s" },
                  { src: "/images/platforms-logo/ubuntu.svg", alt: "Linux & Cloud", delay: "2.8s" },
                ].map((tech, idx) => (
                  <div
                    key={idx}
                    style={{ animationDelay: tech.delay }}
                    className="group shrink-0 animate-float-icon will-change-transform transition-transform duration-300 hover:scale-115"
                  >
                    <ImageMod
                      src={tech.src}
                      alt={tech.alt}
                      className="size-14 sm:size-16 lg:size-18 object-contain drop-shadow-[0_0_16px_rgba(147,122,255,0.25)] transition-all duration-300 group-hover:drop-shadow-[0_0_24px_rgba(147,122,255,0.6)]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Generation */}
      {/* <LeadGeneration
        lead_generation={{
          enable: true,
          title: "Free IT Guide for <strong>Technology Leaders</strong>",
          subtitle:
            "The Enterprise Modernization Playbook: 5 Architecture Bottlenecks Slowing Your Team Down.",
          content:
            "Did you know that organizations lose up to 35% of engineering capacity to technical debt, manual deployments, and fragmented infrastructure?\n\nDownload our <strong>FREE</strong> Architecture & Security Checklist to benchmark your cloud readiness, web/mobile performance, and security posture.",
          list: [
            "<strong>Cloud & SAP Readiness Audit:</strong> Identify over-provisioned workloads and optimize multi-cloud spend.",
            "<strong>Security & VAPT Checklist:</strong> Essential Zero-Trust, IAM, and ISO 27001 readiness controls.",
            "<strong>Web, Mobile & CI/CD Maturity:</strong> Practical steps to ship faster with zero-downtime deployments.",
          ],
          image: "/images/ebook.png",
          button: {
            enable: true,
            label: "Download Free IT Checklist",
            link: "/contact",
          },
        }}
      /> */}

      {/* <Testimonial testimonialData={testimonialData} /> */}

      <Faq faqData={faqData} />

      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default HomePage;
