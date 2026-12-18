import type { CaseStudy } from "@/types";

export const caseStudyPageData: CaseStudy = {
  title: "Case Studies",
  meta_title: "Case Studies - Avenza Innovation Solutions",
  description:
    "See how enterprises partner with Avenza Innovation Solutions to modernize software, cloud, and cybersecurity.",
  image: "",
  draft: false,
  page_header: {
    badge: "Case Studies",
    title: "Real Results From Enterprise <strong>Clients</strong>",
    content:
      "Explore how organizations across finance, healthcare, and SaaS partner with Avenza Innovation Solutions to modernize infrastructure, ship faster, and strengthen security.",
  },
};

export interface CaseStudyItem {
  id: string;
  data: {
    title: string;
    meta_title: string;
    description: string;
    date: string;
    image: string;
    thumbnail: string;
    badge: string;
    logo: string;
    company: string;
    stats: Array<{ value: string; label: string }>;
    client_info: Array<{ icon: string; label: string; value: string }>;
    overview: { image: string; title: string; content: string };
    challenges: {
      title: string;
      content: string;
      quote: string;
      quote_author: { name: string; designation: string; avatar: string };
    };
    solution: {
      image: string;
      title: string;
      content: string;
      items: string[];
    };
    results: {
      title: string;
      content: string;
      metrics: Array<{ value: string; label: string }>;
    };
  };
}

export const caseStudiesList: CaseStudyItem[] = [
  {
    id: "kyber-security",
    data: {
      title: "Kyber Financial Achieves 99.99% Uptime & Zero-Trust Security",
      meta_title: "Kyber Financial Case Study - Avenza Innovation Solutions",
      description:
        "How Kyber Financial modernized its core cloud infrastructure and achieved Zero-Trust SOC 2 compliance with Avenza Innovation Solutions.",
      date: "2026-01-20",
      image: "/images/case-study-hero.png",
      thumbnail: "/images/case-study-hero.png",
      badge: "FinTech & Security",
      logo: "/images/brands/pingdom-logo-svg-150px.svg",
      company: "Kyber Financial",
      stats: [
        { value: "42%", label: "Lower cloud infrastructure spend" },
        { value: "99.99%", label: "Production uptime SLA" },
      ],
      client_info: [
        {
          icon: "/images/icons/careerdevelopment.svg",
          label: "Client",
          value: "Kyber Financial",
        },
        {
          icon: "/images/icons/healthicon.svg",
          label: "Industry",
          value: "FinTech",
        },
        {
          icon: "/images/icons/paidtimeoff.svg",
          label: "Service",
          value: "Cloud & Cybersecurity",
        },
        {
          icon: "/images/icons/wellbeing.svg",
          label: "Date",
          value: "20 Jan 2026",
        },
      ],
      overview: {
        image: "/images/case-study-overview.png",
        title: "Overview",
        content:
          "Kyber Financial needed to migrate its legacy monolithic payment processing environment to a resilient, cloud-native architecture without interrupting live transactions.\n\nWhen they engaged Avenza Innovation Solutions, their deployments took days of manual coordination and lacked automated security scanning.",
      },
      challenges: {
        title: "Challenges",
        content:
          "Legacy on-premise servers created scaling bottlenecks during peak transaction hours and required costly manual maintenance windows.\n\nIn addition, strict financial compliance rules demanded Zero-Trust network segmentation, encrypted secrets management, and continuous audit logging.",
        quote:
          "Avenza Innovation Solutions delivered a seamless cloud migration and security posture that exceeded our compliance auditors' expectations.",
        quote_author: {
          name: "Sarah Mitchell",
          designation: "VP of Infrastructure",
          avatar: "/images/avatar.png",
        },
      },
      solution: {
        image: "/images/case-study-solution.png",
        title: "Solution",
        content:
          "Our cloud and security architects designed a multi-region AWS Kubernetes platform with Terraform IaC and automated DevSecOps pipelines.",
        items: [
          "Zero-downtime migration to multi-region AWS EKS",
          "Zero-Trust IAM, WAF, and automated secrets rotation",
          "GitHub Actions CI/CD with automated SAST/DAST gates",
          "24/7 observability with centralized OpenTelemetry logging",
        ],
      },
      results: {
        title: "Results",
        content:
          "Within 90 days, Kyber Financial cut monthly cloud spend by 42% through rightsizing and autoscaling while reducing release cycles from days to under 15 minutes.",
        metrics: [
          { value: "42%", label: "Cloud Cost Saved" },
          { value: "99.99%", label: "Uptime SLA" },
          { value: "10x", label: "Faster Releases" },
        ],
      },
    },
  },
  {
    id: "technova",
    data: {
      title: "TechNova Systems Scales AI & SaaS Delivery by 3x",
      meta_title: "TechNova Systems Case Study - Avenza Innovation Solutions",
      description:
        "How TechNova Systems partnered with Avenza Innovation Solutions to build an AI-powered analytics platform and modern API layer.",
      date: "2026-02-15",
      image: "/images/case-study-hero-2.png",
      thumbnail: "/images/case-study-hero-2.png",
      badge: "Enterprise SaaS",
      logo: "/images/brands/dropbox-logo-svg-150px.svg",
      company: "TechNova Systems",
      stats: [
        { value: "3x", label: "Faster feature velocity" },
        { value: "60%", label: "Lower query latency" },
      ],
      client_info: [
        {
          icon: "/images/icons/careerdevelopment.svg",
          label: "Client",
          value: "TechNova Systems",
        },
        {
          icon: "/images/icons/healthicon.svg",
          label: "Industry",
          value: "Enterprise SaaS",
        },
        {
          icon: "/images/icons/paidtimeoff.svg",
          label: "Service",
          value: "Custom Software & AI",
        },
        {
          icon: "/images/icons/wellbeing.svg",
          label: "Date",
          value: "15 Feb 2026",
        },
      ],
      overview: {
        image: "/images/case-study-overview.png",
        title: "Overview",
        content:
          "TechNova Systems wanted to transform its B2B reporting suite into a real-time, AI-assisted analytics platform for enterprise customers.\n\nThey partnered with Avenza Innovation Solutions for a dedicated full-stack and AI engineering pod.",
      },
      challenges: {
        title: "Challenges",
        content:
          "Customer dashboards took up to 18 seconds to load complex aggregations, and onboarding new enterprise integrations required custom one-off scripts.",
        quote:
          "Avenza's engineers integrated directly with our product team and shipped our AI analytics suite two quarters ahead of schedule.",
        quote_author: {
          name: "Marcus Chen",
          designation: "Chief Technology Officer",
          avatar: "/images/avatar.png",
        },
      },
      solution: {
        image: "/images/case-study-solution.png",
        title: "Solution",
        content:
          "We architected a high-throughput API gateway, modernized the frontend in React, and deployed a tenant-isolated RAG AI assistant.",
        items: [
          "Modern React & TypeScript analytics dashboard",
          "High-performance FastAPI & PostgreSQL data layer",
          "Tenant-isolated LLM & RAG natural language querying",
          "Automated Playwright & Jest QA regression suite",
        ],
      },
      results: {
        title: "Results",
        content:
          "Within 90 days of launch, enterprise customer adoption of the new AI reporting suite grew 320%, while average dashboard load times dropped by 60%.",
        metrics: [
          { value: "320%", label: "AI Suite Adoption" },
          { value: "60%", label: "Faster Queries" },
          { value: "3x", label: "Sprint Velocity" },
        ],
      },
    },
  },
];
