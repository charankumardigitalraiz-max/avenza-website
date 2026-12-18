import type { BlogIndex } from "@/types";

export const blogPageData: BlogIndex = {
  title: "Blog",
  meta_title: "Engineering & IT Insights - Avenza Innovation Solutions",
  description:
    "Insights, architecture guides, and best practices on web, mobile, cloud, SAP, cybersecurity, and AI.",
  image: "",
  draft: false,
  page_header: {
    title: "Engineering & IT <strong>Insights</strong>",
    featured_post: "human-touch-ai-marketing",
  },
  featured_post: { enable: true },
  latest_posts: {
    enable: true,
    title: "Latest Technology Insights",
  },
};

export interface BlogPostItem {
  id: string;
  data: {
    title: string;
    meta_title: string;
    description: string;
    date: string;
    image: string;
    author: string;
    author_image: string;
    tag: string;
    read_time: string;
    categories: string[];
    tags: string[];
  };
  sections: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
}

export const blogPosts: BlogPostItem[] = [
  {
    id: "human-touch-ai-marketing",
    data: {
      title:
        "Architecting Enterprise AI: Balancing LLM Automation with Human Oversight",
      meta_title: "Architecting Enterprise AI - Avenza Innovation Solutions",
      description:
        "How engineering leaders deploy production LLM copilots and RAG pipelines with strong governance, security, and human-in-the-loop controls.",
      date: "2026-01-20T05:00:00Z",
      image: "/images/blog/featured-cover.png",
      author: "Theresa Webb",
      author_image: "/images/blog/author-1.png",
      tag: "Featured",
      read_time: "5 min read",
      categories: ["AI & Data"],
      tags: ["AI", "Architecture", "Enterprise"],
    },
    sections: [
      {
        heading: "AI as an Engineering Force Multiplier",
        paragraphs: [
          "Modern AI systems—from retrieval-augmented generation (RAG) copilots to automated incident triage—dramatically accelerate enterprise workflows. However, shipping AI to production requires more than a prompt: it demands clean data pipelines, strict tenant isolation, and deterministic guardrails.",
        ],
      },
      {
        heading: "Security & Governance First",
        paragraphs: [
          "Enterprise teams cannot afford data leakage or unverified outputs. At Avenza Innovation Solutions, we design AI architectures with role-based access control, audit logging, and PII redaction built into the API gateway layer.",
        ],
      },
      {
        heading: "Key Takeaways for CTOs",
        paragraphs: [
          "The most reliable enterprise AI systems pair automated synthesis with human approval for high-stakes decisions.",
        ],
        bullets: [
          "Ground LLM responses in verified internal knowledge bases via RAG",
          "Enforce strict IAM and tenant boundaries at the vector-store level",
          "Monitor latency, token cost, and accuracy continuously in production",
        ],
      },
    ],
  },
  {
    id: "post-1",
    data: {
      title:
        "Zero-Downtime Cloud Migration: A Practical Blueprint for Legacy Apps",
      meta_title:
        "Zero-Downtime Cloud Migration - Avenza Innovation Solutions",
      description:
        "A step-by-step approach to migrating monolithic applications to AWS and Kubernetes without disrupting users.",
      date: "2026-01-14T05:00:00Z",
      image: "/images/blog/post-1.png",
      author: "Daniel Jenson",
      author_image: "/images/blog/author-1.png",
      tag: "Cloud",
      read_time: "6 min read",
      categories: ["Cloud & DevOps"],
      tags: ["AWS", "Kubernetes", "Migration"],
    },
    sections: [
      {
        heading: "Moving Beyond Lift-and-Shift",
        paragraphs: [
          "Simply moving virtual machines to the cloud rarely delivers the cost savings or agility organizations expect. True modernization pairs incremental strangler-fig API extraction with Infrastructure as Code.",
        ],
        bullets: [
          "Establish baseline observability and synthetic health checks before migration",
          "Use dual-write or CDC database replication to keep data synchronized",
          "Roll out traffic gradually using weighted DNS or load-balancer canary rules",
        ],
      },
    ],
  },
  {
    id: "post-2",
    data: {
      title: "Zero-Trust Security Checklist for Modern SaaS & Enterprise APIs",
      meta_title: "Zero-Trust Security Checklist - Avenza Innovation Solutions",
      description:
        "Essential identity, network, and CI/CD security controls every engineering organization should enforce.",
      date: "2026-01-10T05:00:00Z",
      image: "/images/blog/post-2.png",
      author: "Toun Aalbers",
      author_image: "/images/blog/author-1.png",
      tag: "Security",
      read_time: "5 min read",
      categories: ["Cybersecurity"],
      tags: ["Zero-Trust", "SOC 2", "DevSecOps"],
    },
    sections: [
      {
        heading: "Assume Breach, Verify Every Request",
        paragraphs: [
          "Perimeter firewalls are no longer enough for distributed cloud teams and microservices. Zero-Trust architecture verifies identity, device posture, and least-privilege permissions on every call.",
        ],
        bullets: [
          "Enforce short-lived OIDC tokens and MFA across all cloud and Git providers",
          "Automate SAST, dependency scanning, and container image signing in CI/CD",
          "Encrypt sensitive data at rest and in transit with automated key rotation",
        ],
      },
    ],
  },
  {
    id: "post-3",
    data: {
      title: "FinOps in Practice: Cutting Cloud Infrastructure Waste by 35%",
      meta_title:
        "FinOps Cloud Cost Optimization - Avenza Innovation Solutions",
      description:
        "Practical strategies to rightsize Kubernetes clusters, eliminate idle workloads, and gain unit-cost visibility.",
      date: "2026-01-05T05:00:00Z",
      image: "/images/blog/post-3.png",
      author: "Josh Wangombe",
      author_image: "/images/blog/author-1.png",
      tag: "FinOps",
      read_time: "4 min read",
      categories: ["Cloud & DevOps"],
      tags: ["FinOps", "Cloud", "Optimization"],
    },
    sections: [
      {
        heading: "Why Cloud Bills Creep Up",
        paragraphs: [
          "Without automated tagging and autoscaling policies, staging environments, orphaned volumes, and over-provisioned nodes silently inflate monthly cloud spend.",
        ],
        bullets: [
          "Rightsize compute instances based on 30-day p95 CPU and memory metrics",
          "Use Spot/Preemptible nodes for stateless batch and CI/CD workloads",
          "Automate off-hours shutdowns for non-production environments",
        ],
      },
    ],
  },
  {
    id: "post-4",
    data: {
      title:
        "Microservices vs. Modular Monoliths: Choosing the Right Architecture",
      meta_title:
        "Microservices vs Modular Monoliths - Avenza Innovation Solutions",
      description:
        "How to pick an application architecture that matches your team size, scaling needs, and release velocity.",
      date: "2025-12-28T05:00:00Z",
      image: "/images/blog/post-4.png",
      author: "Josh Wangombe",
      author_image: "/images/blog/author-1.png",
      tag: "Architecture",
      read_time: "6 min read",
      categories: ["Software Engineering"],
      tags: ["Architecture", "APIs", "Backend"],
    },
    sections: [
      {
        heading: "Avoiding Premature Complexity",
        paragraphs: [
          "Splitting an early-stage product into dozens of microservices introduces network latency, distributed tracing overhead, and deployment friction. Often, a well-structured modular monolith delivers faster iteration with clean domain boundaries.",
        ],
      },
    ],
  },
  {
    id: "post-5",
    data: {
      title: "CI/CD Pipelines That Ship: Automating QA, Security & Releases",
      meta_title: "CI/CD Pipelines That Ship - Avenza Innovation Solutions",
      description:
        "How automated testing, preview environments, and canary rollouts eliminate release-day stress.",
      date: "2025-12-20T05:00:00Z",
      image: "/images/blog/post-5.png",
      author: "Peter van Ursel",
      author_image: "/images/blog/author-1.png",
      tag: "DevOps",
      read_time: "5 min read",
      categories: ["Cloud & DevOps"],
      tags: ["CI/CD", "QA", "Automation"],
    },
    sections: [
      {
        heading: "Making Releases Boring and Predictable",
        paragraphs: [
          "High-performing engineering teams deploy multiple times a day because every commit passes through fast, deterministic quality gates.",
        ],
        bullets: [
          "Ephemeral preview environments for every pull request",
          "Automated unit, integration, and Playwright end-to-end tests",
          "Automated rollback triggers tied to error-rate and latency SLOs",
        ],
      },
    ],
  },
  {
    id: "post-6",
    data: {
      title: "Designing Enterprise Dashboards Users Actually Love",
      meta_title:
        "Designing Enterprise Dashboards - Avenza Innovation Solutions",
      description:
        "UI/UX principles for turning dense operational data into clear, actionable enterprise interfaces.",
      date: "2025-12-12T05:00:00Z",
      image: "/images/blog/post-6.png",
      author: "Sarah Mitchell",
      author_image: "/images/blog/author-1.png",
      tag: "Design",
      read_time: "4 min read",
      categories: ["UI/UX Design"],
      tags: ["Design Systems", "UI/UX", "Product"],
    },
    sections: [
      {
        heading: "Clarity Over Clutter",
        paragraphs: [
          "Enterprise users don't need more charts on a screen—they need immediate answers to what changed, why it matters, and what action to take next.",
        ],
        bullets: [
          "Progressive disclosure: surface key KPIs first, with drill-down drawers for raw logs",
          "Consistent, accessible design tokens across dark and light modes",
          "Sub-second perceived performance with optimistic UI and skeleton states",
        ],
      },
    ],
  },
];
