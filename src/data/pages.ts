import type {
  About,
  Contact,
  Features,
  Homepage,
  Integrations,
} from "@/types";

export const homepageData: Homepage = {
  banner: {
    title:
      "End-to-End Web, Mobile, Cloud & AI Engineering for <strong>Modern Enterprises</strong>",
    content:
      "Avenza Innovation Solutions builds scalable web applications, native & cross-platform mobile apps, SAP & cloud infrastructure, cybersecurity, and AI systems — engineered for measurable business impact.",
    button_primary: {
      enable: true,
      label: "Explore Our Services",
      link: "/features",
    },
    button_secondary: {
      enable: true,
      label: "Book a Consultation",
      link: "/contact",
    },
  },
  main_features: {
    enable: true,
    title:
      "Are Legacy Systems Slowing Down Your <strong>Digital Growth?</strong>",
    content:
      "Outdated architecture, fragmented tooling, and security gaps cost enterprises time and revenue. We modernize your entire technology stack from the inside out.",
    items: [
      "Brittle Legacy Codebases",
      "High Cloud Infrastructure Costs",
      "Disconnected Data Silos",
      "Unpatched Security Vulnerabilities",
      "Slow Web & Mobile Release Cycles",
      "Lack of Dedicated Engineering Capacity",
    ],
  },
  value_props: {
    enable: true,
    title:
      "What We Build & Deliver Across <strong>Every Technology Domain</strong>",
    content:
      "From web and mobile engineering to cloud, SAP, AI, and cybersecurity — our specialized teams deliver reliable, scalable systems.",
    items: [
      {
        logo: "/images/value-proposition/values-icon-1.svg",
        title: "Web & Mobile Engineering",
        list: [
          "Custom Web Apps & SaaS Portals",
          "Native iOS (Swift) & Android (Kotlin)",
          "Flutter & React Native Apps",
        ],
      },
      {
        logo: "/images/value-proposition/values-icon-2.svg",
        title: "Cloud, SAP & DevOps",
        list: [
          "AWS, Azure & GCP Architecture",
          "SAP S/4HANA Cloud & BTP",
          "Kubernetes, Docker & CI/CD",
        ],
      },
      {
        logo: "/images/value-proposition/values-icon-3.svg",
        title: "AI, Data & Cybersecurity",
        list: [
          "Generative AI, RAG & Agents",
          "PowerBI, Tableau & Snowflake",
          "Zero-Trust & VAPT Audits",
        ],
      },
      {
        logo: "/images/value-proposition/values-icon-4.svg",
        title: "Industries & Domains",
        list: [
          "FinTech, Healthcare & EdTech",
          "E-Commerce, Retail & Logistics",
          "Enterprise SaaS & On-Demand",
        ],
      },
    ],
  },
  our_features: {
    enable: true,
    title: "Every IT Capability You Need to <strong>Scale with Confidence</strong>",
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
  },
  testimonial_quote: {
    enable: true,
    title:
      "You Shouldn't Have to Manage Five Vendors to Build <strong>World-Class Software</strong>",
    quote:
      "Before partnering with Avenza Innovation Solutions, our cloud migrations, mobile releases, and web platforms were constantly delayed across multiple contractors. Their engineering team unified our stack, cut cloud spend by 38%, and doubled our deployment velocity.",
  },
  single_testimonial: {
    enable: true,
    stats: [
      { value: "150+", label: "Projects Delivered" },
      { value: "99.9%", label: "Uptime SLA" },
      { value: "10+", label: "Core IT Domains" },
    ],
    testimonial: {
      quote:
        "Avenza Innovation Solutions transformed our legacy ERP into a modern cloud-native web and mobile platform ahead of schedule. Their architecture, security rigor, and communication are unmatched.",
      avatar: "/images/avatar.png",
      name: "Ronald Richards",
      company: "VP of Engineering, FinCore Systems",
    },
  },
  growth_process: {
    enable: true,
    title:
      'Your 3-Step Path to <strong class="italic">Digital Transformation</strong>',
    items: [
      {
        logo: "/images/value-proposition/values-icon-2.svg",
        title: "1. Discovery & Architecture",
        content:
          "We audit your existing systems, security posture, and business goals to design a clear, scalable technical roadmap.",
      },
      {
        logo: "/images/value-proposition/values-icon-2.svg",
        title: "2. Agile Build & Integration",
        content:
          "Our dedicated web, mobile, cloud, and AI engineers ship production-ready sprints with transparent weekly demos.",
      },
      {
        logo: "/images/value-proposition/values-icon-2.svg",
        title: "3. Deploy, Secure & Scale",
        content:
          "We launch with automated CI/CD, 24/7 observability, and ongoing managed IT support as your organization grows.",
      },
    ],
    button: {
      enable: true,
      label: "Explore Tech & Domains",
      link: "/integrations",
    },
  },
  integrations: {
    enable: true,
    title: "Tools, Frameworks & <strong>Cloud Ecosystems</strong>",
    items: [
      { image: "/images/platforms-logo/react.svg", alt: "React" },
      { image: "/images/integrations/nextjs.svg", alt: "Next.js" },
      { image: "/images/integrations/flutter.svg", alt: "Flutter" },
      { image: "/images/integrations/fastapi.png", alt: "FastAPI & Python" },
      { image: "/images/integrations/aws.svg", alt: "AWS Cloud" },
      { image: "/images/platforms-logo/docker.svg", alt: "Docker" },
      { image: "/images/platforms-logo/github.svg", alt: "GitHub Actions" },
      { image: "/images/platforms-logo/ubuntu.svg", alt: "Linux & Cloud" },
    ],
  },
  lead_generation: {
    enable: true,
    title: "Free IT Guide for <strong>Technology Leaders</strong>",
    subtitle:
      'The Enterprise Modernization Playbook: 5 Architecture Bottlenecks Slowing Your Team Down.',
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
  },
  pricing: {
    enable: false,
    title: "",
    content: "",
  },
};

export const featuresData: Features = {
  title: "IT Services",
  meta_title: "IT Services - Avenza Innovation Solutions",
  description:
    "Web & mobile development, SAP & cloud engineering, AI/ML, data analytics, cybersecurity, and QA testing.",
  image: "",
  draft: false,
  banner: {
    title:
      "IT Services That Turn <br /> Technology <strong>Into Advantage</strong>",
    content:
      "From custom web & mobile apps and SAP cloud infrastructure to cybersecurity, QA, and AI automation, Avenza Innovation Solutions delivers end-to-end technology services.",
    button_primary: {
      enable: true,
      label: "Explore Tech & Domains",
      link: "/integrations",
    },
    button_secondary: {
      enable: true,
      label: "Book a Consultation",
      link: "/contact",
    },
    image: "/images/automark_dashboard.png",
  },
  partners: {
    enable: true,
    badge: "Trusted IT Partner",
    title:
      "Powering digital infrastructure for <strong>150+ organizations</strong> across 10+ domains",
  },
  smart_platform: {
    enable: true,
    title:
      "Complete web, mobile, cloud & AI <br /> from <strong>one unified partner.</strong>",
    cards: [
      {
        title: "Web & Custom Application Engineering",
        subtitle:
          "Next.js, React, SaaS portals, corporate websites, e-commerce, and enterprise APIs.",
        image: "/images/features/automated-marketing-visual.svg",
        classNames: "",
      },
      {
        title: "AI, Generative AI & Data Analytics",
        subtitle:
          "RAG pipelines, custom LLM agents, PowerBI, Tableau, and Snowflake warehousing.",
        image: "/images/features/ai-powered-graph.svg",
        classNames: "",
      },
      {
        title: "SAP Cloud, AWS, Azure & GCP",
        subtitle:
          "SAP S/4HANA & BTP integration, cloud migrations, Kubernetes, and FinOps.",
        image: "/images/features/grow-your-earnings.svg",
        classNames: "",
      },
      {
        title: "Mobile App Development (iOS, Android & Flutter)",
        subtitle:
          "Native Swift & Kotlin apps, cross-platform Flutter/React Native, booking, logistics, healthcare & FinTech apps.",
        image: "/images/features/turnover-table.svg",
        classNames: "md:col-span-2 lg:col-span-2",
      },
      {
        title: "Cybersecurity, VAPT & QA Testing",
        subtitle:
          "Zero-Trust architecture, penetration testing, ISO 27001 readiness, and automated QA.",
        image: "/images/features/marketing-autopilot.svg",
        classNames: "",
      },
    ],
  },
  service_features: {
    enable: true,
    items: [
      {
        title: "Engineered for <strong>enterprise reliability and speed</strong>",
        image: "/images/features/service-feature-1.svg",
        reverse: false,
        items: [
          {
            icon: "FaGlobe",
            title: "Web & SaaS Platforms",
            content:
              "Corporate portals, custom web apps, headless CMS, and high-converting e-commerce platforms.",
          },
          {
            icon: "FaMobileScreen",
            title: "iOS, Android & Cross-Platform",
            content:
              "Native Swift/Kotlin and Flutter/React Native mobile apps built for scale and 4.9★ store ratings.",
          },
          {
            icon: "FaBrain",
            title: "AI & Generative AI",
            content:
              "RAG knowledge copilots, LLM fine-tuning, and autonomous workflow agents.",
          },
          {
            icon: "FaLock",
            title: "Zero-Trust Cybersecurity",
            content:
              "Web & mobile VAPT audits, DevSecOps automation, and ISO 27001 compliance.",
          },
        ],
      },
      {
        title:
          "The IT partner built to <strong>scale across every domain</strong>",
        image: "/images/features/service-feature-2.svg",
        reverse: true,
        items: [
          {
            icon: "FaCloud",
            title: "Cloud, SAP & DevOps",
            content:
              "AWS, Azure, GCP, SAP S/4HANA Cloud, Kubernetes, and zero-downtime CI/CD pipelines.",
          },
          {
            icon: "FaChartSimple",
            title: "Data Analytics & BI",
            content:
              "Real-time PowerBI, Tableau, Snowflake, and BigQuery executive decision dashboards.",
          },
          {
            icon: "FaShieldHalved",
            title: "Automated Testing & QA",
            content:
              "End-to-end Playwright regression, API load testing, and 24/7 SLA monitoring.",
          },
          {
            icon: "FaBuilding",
            title: "Industry Domain Expertise",
            content:
              "Tailored architectures for FinTech, Healthcare, EdTech, Logistics, Retail, and Enterprise SaaS.",
          },
        ],
      },
    ],
  },
};

export const integrationsData: Integrations = {
  title: "Tech Stack & Domains",
  meta_title: "Tools, Technologies & Domains - Avenza Innovation Solutions",
  description:
    "Explore the web, mobile, cloud, SAP, AI, data, cybersecurity technologies and industry domains engineered by Avenza Innovation Solutions.",
  image: "",
  draft: false,
  page_header: {
    title: "Tools, Technologies & <strong>Domains We Serve</strong>",
  },
  integrations: {
    enable: true,
    items: [
      { icon: "FaReact", class: "text-[#61DAFB]", title: "React & Next.js (Web)" },
      { icon: "FaMobileScreen", class: "text-[#54C5F8]", title: "Flutter & React Native" },
      { icon: "FaApple", class: "text-white", title: "iOS Native (Swift)" },
      { icon: "FaAndroid", class: "text-[#3DDC84]", title: "Android Native (Kotlin)" },
      { icon: "FaAws", class: "text-[#FF9900]", title: "AWS Cloud & EKS" },
      { icon: "FaMicrosoft", class: "text-[#00A4EF]", title: "Microsoft Azure" },
      { icon: "FaGoogle", class: "text-[#4285F4]", title: "Google Cloud & BigQuery" },
      { icon: "FaDocker", class: "text-[#2496ED]", title: "Docker & Kubernetes" },
      { icon: "FaNodeJs", class: "text-[#339933]", title: "Node.js & TypeScript" },
      { icon: "FaPython", class: "text-[#3776AB]", title: "Python, AI & RAG" },
      { icon: "FaDatabase", class: "text-[#336791]", title: "PostgreSQL & Snowflake" },
      { icon: "FaCloudflare", class: "text-[#F38020]", title: "Zero-Trust & Cloudflare" },
      { icon: "FaHeartPulse", class: "text-primary", title: "Healthcare & MedTech" },
      { icon: "FaLandmark", class: "text-primary", title: "FinTech & Banking" },
      { icon: "FaTruckFast", class: "text-primary", title: "Logistics & On-Demand" },
      { icon: "FaGraduationCap", class: "text-primary", title: "EdTech & Enterprise SaaS" },
    ],
  },
};

export const aboutData: About = {
  title: "About Us",
  meta_title: "About Us - Avenza Innovation Solutions",
  description:
    "Your end-to-end IT consulting, software engineering, and cloud transformation partner.",
  image: "",
  draft: false,
  page_header: {
    title: "Your Engineering-Driven <strong>IT Partner.</strong>",
    subtitle:
      "At Avenza Innovation Solutions, we combine senior software engineering, cloud architecture, cybersecurity, and AI to build systems that power modern enterprises.",
    image: "/images/about_hero.png",
  },
  stats: {
    enable: true,
    items: [
      { value: "150+", label: "Enterprise Projects" },
      { value: "99.9%", label: "Infrastructure Uptime" },
      { value: "24/7", label: "Managed IT Operations" },
      { value: "50+", label: "Certified Engineers" },
    ],
  },
  our_team: {
    enable: true,
    badge: "Our Leadership",
    title: "Meet Our <strong>Engineering Leaders</strong>",
    members: [
      {
        image: "/images/peoples/indian-leader-1.jpg",
        name: "Vikramaditya Rao",
        role: "Co-Founder & Chief Architect",
      },
      {
        image: "/images/peoples/indian-leader-2.jpg",
        name: "Kavita Krishnan",
        role: "Co-Founder & CEO",
      },
      {
        image: "/images/peoples/indian-leader-3.jpg",
        name: "Rohan Deshmukh",
        role: "VP of Cloud & Security",
      },
      {
        image: "/images/peoples/indian-leader-4.jpg",
        name: "Siddharth Verma",
        role: "Head of Client Delivery",
      },
    ],
  },
  core_values: {
    enable: true,
    badge: "Our Core Mission",
    title: "Empowering Organizations Through <strong>Reliable Technology</strong>",
    subtitle:
      "We replace fragmented legacy systems with secure, scalable software and cloud infrastructure—so your teams can innovate faster.",
    items: [
      { logo: "/images/icons/innovation.svg", title: "Engineering Excellence", is_starred: false },
      { logo: "/images/icons/security.svg", title: "Zero-Trust Security", is_starred: false },
      { logo: "/images/icons/collaboration.svg", title: "Transparent Delivery", is_starred: false },
      { logo: "/images/icons/result-driven.svg", title: "Measurable ROI", is_starred: false },
      { logo: "/images/icons/creativity.svg", title: "AI & Cloud Innovation", is_starred: true },
      { logo: "/images/icons/innovation.svg", title: "Client-First Mindset", is_starred: false },
      { logo: "/images/icons/membership.svg", title: "Predictable Delivery", is_starred: false },
      { logo: "/images/icons/starred-folder.svg", title: "24/7 SLA Support", is_starred: false },
      { logo: "/images/features-menu-icon.svg", title: "Continuous Modernization", is_starred: false },
    ],
  },
};

export const contactData: Contact = {
  title: "Contact Us",
  meta_title: "Contact Us - Avenza Innovation Solutions",
  description:
    "Have an IT project, cloud migration, or software challenge? Connect with Avenza Innovation Solutions.",
  image: "",
  draft: false,
  page_header: {
    title: "Have a project in mind? <strong>Let's talk</strong>",
    subtitle:
      "Whether you need custom web or mobile development, cloud & SAP modernization, cybersecurity audits, or AI solutions, our architects are ready to help.",
  },
  contact_info: {
    enable: true,
    items: [
      {
        type: "email",
        title: "Email Us",
        detail: "contact@avenzainnovationsolutions.com\ninfo@avenzainnovationsolutions.com",
        link: "mailto:contact@avenzainnovationsolutions.com",
        icon: "FaEnvelope",
      },
      {
        type: "phone",
        title: "Call Us",
        detail: "+91 8978928833",
        link: "tel:+918978928833",
        icon: "FaPhone",
      },
      {
        type: "calendar",
        title: "Book A Consultation",
        detail: "Schedule a 30-minute technical discovery call",
        link: "https://avenzainnovationsolutions.com/contact",
        icon: "FaCalendarCheck",
      },
    ],
  },
};
