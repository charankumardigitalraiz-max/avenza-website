import type {
  BrandsSection,
  BusinessNeedsSection,
  ComparisonRowSection,
  CtaSection,
  FaqSection,
  OurStorySection,
  TestimonialSection,
} from "@/types";

export const brandsData: BrandsSection = {
  enable: true,
  title:
    'Trusted by <strong class="text-primary">150+</strong> forward-thinking enterprises to power their software, cloud, and IT operations.',
  images: [
    { src: "/images/brands/dropbox-logo-svg-150px.svg", alt: "Dropbox" },
    { src: "/images/brands/hubspot-logo-svg-150.svg", alt: "HubSpot" },
    { src: "/images/brands/livechat-logo-svg-150px.svg", alt: "LiveChat" },
    { src: "/images/brands/pingdom-logo-svg-150px.svg", alt: "Pingdom" },
    { src: "/images/brands/scapic-logo-svg-150px.svg", alt: "Scapic" },
  ],
};

export const bnData: BusinessNeedsSection = {
  enable: true,
  badge: "",
  title: "The 5 Pillars of <strong>Enterprise IT</strong>",
  items: [
    {
      image: "/images/brands-group-1.png",
      number: "01",
      title: "STRATEGY",
      content:
        "Align your technology roadmap, architecture, and cloud budget with measurable business outcomes.",
    },
    {
      image: "/images/brands-group-2.png",
      number: "02",
      title: "ENGINEER",
      content:
        "Build resilient web, mobile, and API platforms using modern frameworks and clean, maintainable code.",
    },
    {
      image: "/images/brands-group-3.png",
      number: "03",
      title: "AUTOMATE",
      content:
        "Streamline CI/CD pipelines, infrastructure-as-code, and AI workflows to eliminate manual bottlenecks.",
    },
    {
      image: "/images/brands-group-4.png",
      number: "04",
      title: "SECURE",
      content:
        "Protect applications and customer data with Zero-Trust security, encryption, and continuous compliance.",
    },
    {
      image: "/images/brands-group-5.png",
      number: "05",
      title: "SCALE",
      content:
        "Operate globally with 24/7 observability, multi-region cloud resilience, and dedicated SLA support.",
    },
  ],
};

export const comparisonData: ComparisonRowSection = {
  enable: true,
  badge: "Unified Delivery",
  title: "Technology Stack & <strong>Measurable Outcomes</strong>",
  items: [
    {
      title: "Web & SaaS Engineering",
      outcome: "100/100 Performance",
      images: [
        "/images/platforms-logo/react.svg",
        "/images/integrations/nextjs.svg",
        "/images/platforms-logo/figma.svg",
      ],
    },
    {
      title: "Mobile App Development",
      outcome: "iOS & Android Ready",
      images: [
        "/images/integrations/flutter.svg",
        "/images/platforms-logo/react.svg",
      ],
    },
    {
      title: "Cloud, SAP & DevOps",
      outcome: "99.99% Uptime SLA",
      images: [
        "/images/integrations/aws.svg",
        "/images/platforms-logo/docker.svg",
        "/images/platforms-logo/ubuntu.svg",
      ],
    },
    {
      title: "AI, Data & Analytics",
      outcome: "10x Faster Insights",
      images: [
        "/images/integrations/fastapi.png",
        "/images/platforms-logo/github.svg",
      ],
    },
    {
      title: "Cybersecurity & QA",
      outcome: "Zero-Trust Verified",
      images: [
        "/images/platforms-logo/github.svg",
        "/images/platforms-logo/docker.svg",
        "/images/platforms-logo/ubuntu.svg",
      ],
    },
  ],
};

export const faqData: FaqSection = {
  enable: true,
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about our web, mobile, cloud, SAP, AI, and cybersecurity services.",
  button: {
    enable: true,
    label: "Schedule a Discovery Call",
    link: "/contact",
  },
  items: [
    {
      question: "What IT services does Avenza Innovation Solutions provide?",
      answer:
        "We provide end-to-end IT services including custom web and SaaS development, native iOS/Android and Flutter mobile apps, cloud & DevOps (AWS, Azure, GCP), SAP S/4HANA & BTP advisory, AI & Generative AI, data analytics/BI, cybersecurity & VAPT audits, and automated QA testing.",
    },
    {
      question: "Which industries and domains do you specialize in?",
      answer:
        "We build tailored digital platforms across FinTech, Healthcare, E-Commerce & Retail, Logistics & Delivery, EdTech, Booking & On-Demand Services, and Enterprise SaaS.",
    },
    {
      question: "Can you integrate with or modernize our existing legacy systems?",
      answer:
        "Yes. We specialize in incremental legacy modernization—wrapping existing databases, SAP, and ERPs with modern APIs, migrating monoliths to cloud-native microservices, and ensuring zero business disruption.",
    },
    {
      question: "How do you ensure code quality and cybersecurity?",
      answer:
        "Every project follows strict CI/CD quality gates, automated testing, peer code reviews, VAPT security audits, and OWASP/Zero-Trust standards including ISO 27001 and SOC 2 readiness.",
    },
    {
      question: "How do we get started with a project?",
      answer:
        "Book a free consultation through our Contact page. After an initial discovery call and technical scoping, our dedicated engineering pod can kick off within 1 to 2 weeks.",
    },
  ],
};

export const ourStoryData: OurStorySection = {
  enable: true,
  badge: "Our Philosophy",
  title: "Why We Do What We Do - A Letter From <strong>Our CEO</strong>",
  ceo: {
    image: "/images/peoples/indian-leader-2.jpg",
    name: "Kavita Krishnan",
    role: "Co-Founder & CEO, Avenza Innovation Solutions",
  },
  letter:
    '<p><strong class="text-white font-normal">At Avenza Innovation Solutions, we believe technology should be your strongest competitive advantage—not a constant operational bottleneck.</strong> Too many businesses struggle with fragmented vendors, fragile legacy code, and cloud environments that are expensive to maintain and hard to scale.</p><br><p>We founded Avenza to give growing companies and enterprises a single, accountable engineering partner. Whether you need a custom web or mobile application, SAP & cloud modernization, AI workflow automation, or Zero-Trust cybersecurity, our teams bring senior-level architecture and disciplined execution to every sprint.</p>',
  letter_points_title: "How we partner with you:",
  letter_points: [
    "1. Audit & Architect Your Roadmap",
    "2. Build Web, Mobile, Cloud & AI Systems",
    "3. Secure, Operate & Scale 24/7",
  ],
  closing_content:
    "Stop juggling disconnected agencies and start shipping reliable, secure software that drives real business growth.",
  button: {
    enable: true,
    label: "Explore Our Services",
    link: "/features",
  },
};

export const testimonialData: TestimonialSection = {
  enable: true,
  title: "Real Results From <strong>Enterprise Clients</strong>",
  testimonials: [
    {
      name: "Marvin McKinney",
      designation: "CTO, Nexus Logistics",
      poster: "/images/testimonials/1.png",
      content:
        "Avenza Innovation Solutions re-architected our tracking platform on AWS with Kubernetes and automated CI/CD. Our deployment time dropped from days to minutes, and uptime has been 99.99%.",
      video: "/showcase.mp4",
    },
    {
      name: "Sarah Jenkins",
      designation: "VP of Operations, MedCore Health",
      poster: "/images/testimonials/2.png",
      content:
        "Their cybersecurity and cloud engineering team guided us through a full infrastructure audit and zero-downtime migration. We passed our compliance audit on the first attempt.",
      video: "/showcase.mp4",
    },
    {
      name: "David Alaba",
      designation: "Director of Engineering, RetailPulse",
      poster: "/images/testimonials/3.png",
      content:
        "Replacing three separate contractors with one dedicated Avenza engineering pod saved us months of coordination and accelerated our AI analytics launch by two quarters.",
      video: "/showcase.mp4",
    },
  ],
};

export const ctaData: CtaSection = {
  enable: true,
  title: "Ready to Accelerate Your <strong>Digital Transformation?</strong>",
  description:
    "Partner with Avenza Innovation Solutions to modernize your software, secure your cloud, and scale with confidence.",
  button: {
    enable: true,
    label: "Book a Free Consultation",
    link: "/contact",
  },
};
