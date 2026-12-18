import type { Careers } from "@/types";

export const careersPageData: Careers = {
  title: "Careers",
  meta_title: "Careers - Avenza Innovation Solutions",
  description:
    "Join Avenza Innovation Solutions and build enterprise web, mobile, cloud, cybersecurity, and AI systems.",
  image: "",
  draft: false,
  page_header: {
    title: "Build the Future of <strong>Enterprise IT</strong>",
  },
  gallery: {
    enable: true,
    items: [
      {
        src: "/images/careers/office-1.png",
        alt: "Modern engineering workspace",
        class: "row-span-2 h-[625px]",
      },
      {
        src: "/images/careers/office-2.png",
        alt: "Architecture & sprint review room",
        class: "h-[296px]",
      },
      {
        src: "/images/careers/office-3.png",
        alt: "Collaborative engineering lounge",
        class: "row-span-2 h-[625px]",
      },
      {
        src: "/images/careers/office-4.png",
        alt: "Bright tech office space",
        class: "h-[298px]",
      },
    ],
  },
  what_we_offer: {
    enable: true,
    title: "What We Offer",
    subtitle:
      "At Avenza Innovation Solutions, our engineers, cloud architects, and product designers work on high-impact enterprise systems with full autonomy and modern tooling.",
    offers: [
      {
        logo: "/images/icons/healthicon.svg",
        title: "Health & Wellness",
        list: [
          "Comprehensive health insurance",
          "Mental health & wellness support",
          "Ergonomic home-office stipend",
        ],
      },
      {
        logo: "/images/icons/paidtimeoff.svg",
        title: "Flexible Time Off",
        list: [
          "Generous paid vacation policy",
          "Remote-first flexibility",
          "Parental & family leave",
        ],
      },
      {
        logo: "/images/icons/wellbeing.svg",
        title: "Competitive Compensation",
        list: [
          "Top-tier engineering salaries",
          "Performance & delivery bonuses",
          "Retirement & 401(k) matching",
        ],
      },
      {
        logo: "/images/icons/careerdevelopment.svg",
        title: "Certifications & Growth",
        list: [
          "AWS / Azure / Security cert budget",
          "Senior architecture mentorship",
          "Conference & learning allowance",
        ],
      },
    ],
  },
  staff_testimonials: {
    enable: true,
    title: "What Our Engineers Say",
    items: [
      {
        quote:
          "Every sprint at Avenza solves real architectural challenges—from multi-region Kubernetes migrations to production AI pipelines. You're trusted to own your craft.",
        avatar: "/images/avatar.png",
        name: "Sarah Mitchell",
        designation: "Principal Cloud Architect",
      },
      {
        quote:
          "The engineering culture here is collaborative, pragmatic, and deeply focused on quality. Shipping clean, secure systems with senior peers makes every week rewarding.",
        avatar: "/images/avatar.png",
        name: "James Carter",
        designation: "Staff Software Engineer",
      },
    ],
  },
  open_positions: { enable: true },
};

export interface CareerJobItem {
  id: string;
  data: {
    title: string;
    meta_title: string;
    description: string;
    type: string;
    location: string;
    banner_image: string;
    job_info: Array<{ label: string; value: string; icon: string }>;
  };
  jobDescription: string;
  responsibilities: Array<{ title: string; detail: string }>;
}

export const careerJobs: CareerJobItem[] = [
  {
    id: "senior-frontend-developer",
    data: {
      title: "Senior Frontend Developer",
      meta_title:
        "Senior Frontend Developer - Avenza Innovation Solutions Careers",
      description:
        "Build and maintain scalable enterprise web applications using React, TypeScript, and modern frontend architecture.",
      type: "Full time",
      location: "Remote / Hybrid",
      banner_image: "/images/careers/career-details-banner.png",
      job_info: [
        {
          label: "Department",
          value: "Engineering",
          icon: "/images/icons/careerdevelopment.svg",
        },
        {
          label: "Location",
          value: "Remote / Hybrid",
          icon: "/images/icons/paidtimeoff.svg",
        },
        {
          label: "Type",
          value: "Full Time",
          icon: "/images/icons/wellbeing.svg",
        },
        {
          label: "Posted",
          value: "20 Jan 2026",
          icon: "/images/icons/healthicon.svg",
        },
      ],
    },
    jobDescription:
      "We're looking for a Senior Frontend Developer to join Avenza Innovation Solutions. You'll partner with product designers, backend engineers, and solutions architects to build fast, accessible, and resilient enterprise web applications.",
    responsibilities: [
      {
        title: "Architect modern web interfaces —",
        detail:
          "Own frontend architecture using React, Next.js, and TypeScript with clean, reusable component systems.",
      },
      {
        title: "Collaborate across engineering —",
        detail:
          "Work closely with UI/UX designers and API teams to deliver seamless, high-performing user experiences.",
      },
      {
        title: "Drive performance & quality —",
        detail:
          "Optimize Core Web Vitals, accessibility (WCAG), and automated testing coverage across production applications.",
      },
    ],
  },
  {
    id: "marketing-specialist",
    data: {
      title: "Cloud & DevOps Engineer",
      meta_title:
        "Cloud & DevOps Engineer - Avenza Innovation Solutions Careers",
      description:
        "Design, automate, and secure multi-cloud infrastructure, Kubernetes clusters, and CI/CD pipelines.",
      type: "Full time",
      location: "Remote / Hybrid",
      banner_image: "/images/careers/career-details-banner.png",
      job_info: [
        {
          label: "Department",
          value: "Cloud & DevOps",
          icon: "/images/icons/careerdevelopment.svg",
        },
        {
          label: "Location",
          value: "Remote / Hybrid",
          icon: "/images/icons/paidtimeoff.svg",
        },
        {
          label: "Type",
          value: "Full Time",
          icon: "/images/icons/wellbeing.svg",
        },
        {
          label: "Posted",
          value: "18 Feb 2026",
          icon: "/images/icons/healthicon.svg",
        },
      ],
    },
    jobDescription:
      "Avenza Innovation Solutions is hiring a Cloud & DevOps Engineer to architect and manage high-availability cloud environments across AWS, Azure, and GCP for our enterprise clients.",
    responsibilities: [
      {
        title: "Infrastructure as Code —",
        detail:
          "Build repeatable, version-controlled cloud environments using Terraform, Kubernetes, and Docker.",
      },
      {
        title: "CI/CD & DevSecOps —",
        detail:
          "Automate build, test, security scanning, and zero-downtime deployment pipelines with GitHub Actions and GitLab.",
      },
      {
        title: "Observability & Reliability —",
        detail:
          "Implement monitoring, alerting, and incident response workflows to maintain 99.99% uptime SLAs.",
      },
    ],
  },
  {
    id: "seo-product-manager",
    data: {
      title: "Technical Product Manager",
      meta_title:
        "Technical Product Manager - Avenza Innovation Solutions Careers",
      description:
        "Lead discovery, technical roadmaps, and agile delivery for enterprise software and AI engagements.",
      type: "Full time",
      location: "Remote / Hybrid",
      banner_image: "/images/careers/career-details-banner.png",
      job_info: [
        {
          label: "Department",
          value: "Product & Delivery",
          icon: "/images/icons/careerdevelopment.svg",
        },
        {
          label: "Location",
          value: "Remote / Hybrid",
          icon: "/images/icons/paidtimeoff.svg",
        },
        {
          label: "Type",
          value: "Full Time",
          icon: "/images/icons/wellbeing.svg",
        },
        {
          label: "Posted",
          value: "10 Feb 2026",
          icon: "/images/icons/healthicon.svg",
        },
      ],
    },
    jobDescription:
      "Avenza Innovation Solutions is hiring a Technical Product Manager to bridge client business goals and engineering execution across custom software, cloud, and AI initiatives.",
    responsibilities: [
      {
        title: "Define product & technical roadmaps —",
        detail:
          "Translate stakeholder requirements into clear user stories, architecture milestones, and sprint backlogs.",
      },
      {
        title: "Lead agile delivery —",
        detail:
          "Run sprint planning, client demos, and risk management to ensure predictable, on-time releases.",
      },
    ],
  },
  {
    id: "ux-ui-designer",
    data: {
      title: "UI/UX Product Designer",
      meta_title:
        "UI/UX Product Designer - Avenza Innovation Solutions Careers",
      description:
        "Design intuitive enterprise dashboards, SaaS interfaces, and scalable design systems.",
      type: "Full time",
      location: "Remote / Hybrid",
      banner_image: "/images/careers/career-details-banner.png",
      job_info: [
        {
          label: "Department",
          value: "Design",
          icon: "/images/icons/careerdevelopment.svg",
        },
        {
          label: "Location",
          value: "Remote / Hybrid",
          icon: "/images/icons/paidtimeoff.svg",
        },
        {
          label: "Type",
          value: "Full Time",
          icon: "/images/icons/wellbeing.svg",
        },
        {
          label: "Posted",
          value: "05 Feb 2026",
          icon: "/images/icons/healthicon.svg",
        },
      ],
    },
    jobDescription:
      "We're looking for a UI/UX Product Designer to craft clean, intuitive digital products and enterprise design systems at Avenza Innovation Solutions.",
    responsibilities: [
      {
        title: "Design end-to-end user flows —",
        detail:
          "Create wireframes, interactive prototypes, and high-fidelity interfaces in Figma for complex web and mobile applications.",
      },
      {
        title: "Build scalable design systems —",
        detail:
          "Maintain consistent component libraries, typography, and accessibility standards across client projects.",
      },
    ],
  },
];
