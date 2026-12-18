export interface ServiceToolItem {
  name: string;
  icon: string;
  color: string;
  category: string;
}

export interface ServiceDetailItem {
  slug: string;
  badge: string;
  icon: string;
  title: string;
  highlightTitle: string;
  shortDesc: string;
  heroDesc: string;
  statVal: string;
  statLabel: string;
  highlights: string[];
  capabilities: Array<{
    title: string;
    desc: string;
    tag: string;
  }>;
  techStack: ServiceToolItem[];
  process: Array<{
    step: string;
    title: string;
    desc: string;
  }>;
}

export const servicesDirectory: ServiceDetailItem[] = [
  {
    slug: "web-development",
    badge: "Web Development",
    icon: "FaGlobe",
    title: "Modern Website & Custom Web Application Engineering",
    highlightTitle: "Modern Web & <strong>SaaS Engineering</strong>",
    shortDesc:
      "Fast, responsive, SEO-optimized web apps, SaaS portals, corporate websites, and e-commerce platforms.",
    heroDesc:
      "We design and engineer high-performance web applications using React, Next.js, TypeScript, and scalable cloud APIs — built for speed, security, and conversion.",
    statVal: "100/100",
    statLabel: "Lighthouse Performance",
    highlights: [
      "Core Web Vitals & Technical SEO Ready",
      "Responsive Mobile-First Architecture",
      "API-First Microservices & Headless CMS",
    ],
    capabilities: [
      {
        title: "Custom Web Applications",
        desc: "Bespoke full-stack web apps engineered with clean API integrations and modern UI.",
        tag: "Web App",
      },
      {
        title: "Enterprise SaaS & Client Portals",
        desc: "Multi-tenant SaaS dashboards, role-based access, and partner/client portals.",
        tag: "Portal",
      },
      {
        title: "Corporate & Business Websites",
        desc: "High-converting digital flagships with governance, speed, and technical SEO.",
        tag: "Enterprise",
      },
      {
        title: "E-Commerce Platforms",
        desc: "Scalable online storefronts built for fast checkout and inventory sync.",
        tag: "E-Com",
      },
      {
        title: "Headless CMS & WordPress",
        desc: "Flexible content architectures with custom themes and editorial workflows.",
        tag: "CMS",
      },
      {
        title: "Website Redesign & Maintenance",
        desc: "Modernizing legacy sites for Core Web Vitals, accessibility, and 24/7 uptime.",
        tag: "Support",
      },
    ],
    techStack: [
      { name: "React & Next.js", icon: "FaReact", color: "text-[#61DAFB]", category: "Frontend" },
      { name: "Node.js & TypeScript", icon: "FaNodeJs", color: "text-[#339933]", category: "Backend" },
      { name: "Laravel & PHP", icon: "FaLaravel", color: "text-[#FF2D20]", category: "Backend" },
      { name: "Python & FastAPI", icon: "FaPython", color: "text-[#3776AB]", category: "Backend" },
      { name: "MongoDB", icon: "FaLeaf", color: "text-[#47A248]", category: "NoSQL DB" },
      { name: "PostgreSQL & Redis", icon: "FaDatabase", color: "text-[#336791]", category: "SQL & Cache" },
      { name: "GraphQL & REST APIs", icon: "FaCode", color: "text-primary", category: "API Layer" },
      { name: "Cloudflare & CI/CD", icon: "FaCloudflare", color: "text-[#F38020]", category: "Edge & Ops" },
    ],
    process: [
      {
        step: "01",
        title: "UX & Architecture Blueprint",
        desc: "Wireframes, information architecture, and scalable API contract design.",
      },
      {
        step: "02",
        title: "Agile Full-Stack Sprints",
        desc: "Clean component engineering, responsive UI, and automated integration tests.",
      },
      {
        step: "03",
        title: "Launch & Core Web Vitals",
        desc: "CDN caching, SEO indexing, and continuous uptime monitoring.",
      },
    ],
  },
  {
    slug: "mobile-development",
    badge: "Mobile App Development",
    icon: "FaMobileScreen",
    title: "iOS, Android & Cross-Platform Mobile Engineering",
    highlightTitle: "iOS, Android & <strong>Flutter Mobile Apps</strong>",
    shortDesc:
      "Native Swift & Kotlin apps plus Flutter and React Native codebases built for 4.9★ user experiences.",
    heroDesc:
      "From consumer-grade booking and delivery apps to secure healthcare and FinTech mobile platforms, we engineer smooth, offline-ready mobile applications.",
    statVal: "4.9 ★",
    statLabel: "Avg Store Rating",
    highlights: [
      "Native iOS (Swift) & Android (Kotlin)",
      "Single-Codebase Flutter & React Native",
      "Offline Sync, Biometrics & Push Alerts",
    ],
    capabilities: [
      {
        title: "Native iOS App Development",
        desc: "Swift-powered native iPhone and iPad apps optimized for Apple ecosystem UX.",
        tag: "iOS",
      },
      {
        title: "Native Android Development",
        desc: "High-performance Kotlin apps engineered across modern Android devices.",
        tag: "Android",
      },
      {
        title: "Cross-Platform Flutter & RN",
        desc: "Single-codebase Flutter and React Native apps for faster iOS + Android launches.",
        tag: "Cross-OS",
      },
      {
        title: "Booking & On-Demand Apps",
        desc: "Real-time scheduling, provider matching, push notifications, and payments.",
        tag: "On-Demand",
      },
      {
        title: "Logistics & Live GPS Apps",
        desc: "Real-time route tracking, driver dispatch, and offline-first data sync.",
        tag: "Logistics",
      },
      {
        title: "Healthcare & EdTech Mobile",
        desc: "HIPAA-ready tele-consultation, interactive learning, and media streaming apps.",
        tag: "Domain",
      },
    ],
    techStack: [
      { name: "iOS Native (Swift)", icon: "FaApple", color: "text-white", category: "Apple" },
      { name: "Android (Kotlin)", icon: "FaAndroid", color: "text-[#3DDC84]", category: "Android" },
      { name: "Flutter & React Native", icon: "FaMobileScreen", color: "text-[#54C5F8]", category: "Cross-OS" },
      { name: "Firebase & Realtime", icon: "FaFire", color: "text-[#FFCA28]", category: "Sync & Push" },
      { name: "Node.js & GraphQL", icon: "FaNodeJs", color: "text-[#339933]", category: "Mobile API" },
      { name: "Fastlane CI/CD", icon: "FaBolt", color: "text-primary", category: "Store Release" },
    ],
    process: [
      {
        step: "01",
        title: "Mobile Prototype & Flows",
        desc: "Interactive Figma prototypes validated for thumb-friendly mobile ergonomics.",
      },
      {
        step: "02",
        title: "Native / Cross-OS Build",
        desc: "Offline caching, biometric auth, push notifications, and smooth 60fps animations.",
      },
      {
        step: "03",
        title: "App Store & Play Publishing",
        desc: "Automated beta distribution, store compliance review, and crash analytics.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    badge: "Cloud & DevOps",
    icon: "FaCloud",
    title: "AWS, Azure & GCP Cloud Infrastructure & DevOps",
    highlightTitle: "Cloud, Kubernetes & <strong>DevOps Engineering</strong>",
    shortDesc:
      "Multi-cloud architecture, Kubernetes orchestration, Terraform IaC, and zero-downtime CI/CD pipelines.",
    heroDesc:
      "We modernize infrastructure with Infrastructure as Code, automated DevSecOps pipelines, and FinOps cost optimization to deliver 99.99% production reliability.",
    statVal: "99.99%",
    statLabel: "Uptime SLA",
    highlights: [
      "Zero-Downtime Blue/Green Deployments",
      "Terraform Infrastructure as Code",
      "35%+ Average Cloud FinOps Savings",
    ],
    capabilities: [
      {
        title: "Multi-Cloud Architecture",
        desc: "Resilient AWS, Microsoft Azure, and Google Cloud landing zones and VPCs.",
        tag: "Cloud",
      },
      {
        title: "Kubernetes & Containers",
        desc: "Docker containerization and EKS/AKS/GKE autoscaling cluster management.",
        tag: "K8s",
      },
      {
        title: "Zero-Downtime CI/CD",
        desc: "Automated GitHub Actions & GitLab pipelines with canary & blue-green rollouts.",
        tag: "CI/CD",
      },
      {
        title: "Terraform Infrastructure as Code",
        desc: "Version-controlled, repeatable environments across dev, staging, and prod.",
        tag: "IaC",
      },
      {
        title: "Cloud FinOps & Cost Reduction",
        desc: "Right-sizing compute, spot nodes, and eliminating idle cloud spend by 35%+.",
        tag: "FinOps",
      },
      {
        title: "24/7 Observability & SRE",
        desc: "Centralized logging, OpenTelemetry tracing, and proactive incident response.",
        tag: "SRE",
      },
    ],
    techStack: [
      { name: "Amazon Web Services", icon: "FaAws", color: "text-[#FF9900]", category: "Cloud" },
      { name: "Microsoft Azure", icon: "FaMicrosoft", color: "text-[#00A4EF]", category: "Cloud" },
      { name: "Google Cloud", icon: "FaGoogle", color: "text-[#4285F4]", category: "Cloud" },
      { name: "Docker & Kubernetes", icon: "FaDocker", color: "text-[#2496ED]", category: "Containers" },
      { name: "GitHub Actions", icon: "FaGithub", color: "text-white", category: "CI/CD" },
      { name: "Terraform & IaC", icon: "FaGears", color: "text-primary", category: "Automation" },
    ],
    process: [
      {
        step: "01",
        title: "Cloud & Cost Assessment",
        desc: "Audit current workloads, latency bottlenecks, and security boundaries.",
      },
      {
        step: "02",
        title: "IaC & Pipeline Automation",
        desc: "Codify infrastructure in Terraform and automate CI/CD quality gates.",
      },
      {
        step: "03",
        title: "Zero-Downtime Cutover",
        desc: "Migrate live workloads safely with synthetic monitoring and 24/7 SRE support.",
      },
    ],
  },
  {
    slug: "sap-cloud",
    badge: "SAP Cloud Services",
    icon: "FaBuilding",
    title: "SAP S/4HANA Cloud & BTP Integration Advisory",
    highlightTitle: "SAP S/4HANA Cloud & <strong>BTP Advisory</strong>",
    shortDesc:
      "Enterprise ERP cloud migration, SAP Business Technology Platform extensions, and SAP Fiori UX.",
    heroDesc:
      "Accelerate your enterprise ERP modernization with clean-core SAP S/4HANA Cloud migrations, SAP BTP API extensions, and seamless third-party integrations.",
    statVal: "Enterprise",
    statLabel: "Grade Resilience",
    highlights: [
      "Clean-Core SAP S/4HANA Transitions",
      "Custom Side-by-Side SAP BTP Apps",
      "Real-Time ERP & CRM/Warehouse Sync",
    ],
    capabilities: [
      {
        title: "SAP S/4HANA Cloud Migration",
        desc: "Greenfield and brownfield ERP transitions with zero disruption to finance & ops.",
        tag: "S/4HANA",
      },
      {
        title: "SAP BTP Extensions",
        desc: "Keep your ERP core clean by building custom side-by-side apps on SAP BTP.",
        tag: "BTP",
      },
      {
        title: "SAP Fiori & Custom Portals",
        desc: "Modern, role-based Fiori interfaces for procurement, inventory, and approvals.",
        tag: "Fiori",
      },
      {
        title: "ERP & Third-Party API Sync",
        desc: "Connect SAP seamlessly with CRM, e-commerce, banking, and warehouse systems.",
        tag: "Integration",
      },
      {
        title: "Data Cleansing & Migration",
        desc: "Automated master-data validation, reconciliation, and audit-ready cutovers.",
        tag: "Data",
      },
      {
        title: "Managed SAP Operations",
        desc: "Ongoing Basis administration, performance tuning, and release upgrades.",
        tag: "AMS",
      },
    ],
    techStack: [
      { name: "SAP S/4HANA Cloud", icon: "FaBuilding", color: "text-[#00A4EF]", category: "ERP Core" },
      { name: "SAP BTP & CAP", icon: "FaCubes", color: "text-primary", category: "Extensions" },
      { name: "SAP Fiori UX", icon: "FaReact", color: "text-[#61DAFB]", category: "UI Layer" },
      { name: "SAP Integration Suite", icon: "FaServer", color: "text-[#FF9900]", category: "Middleware" },
      { name: "OData & REST APIs", icon: "FaCode", color: "text-white", category: "APIs" },
      { name: "HANA Data Platform", icon: "FaDatabase", color: "text-[#336791]", category: "Database" },
    ],
    process: [
      {
        step: "01",
        title: "ERP Readiness Assessment",
        desc: "Evaluate custom code, integration touchpoints, and clean-core roadmap.",
      },
      {
        step: "02",
        title: "BTP & Integration Build",
        desc: "Develop side-by-side extensions, Fiori apps, and API connectors.",
      },
      {
        step: "03",
        title: "Validation & Hypercare",
        desc: "End-to-end UAT, cutover rehearsal, and post-go-live hypercare support.",
      },
    ],
  },
  {
    slug: "ai-solutions",
    badge: "AI & Generative AI",
    icon: "FaBrain",
    title: "Generative AI, RAG Pipelines & Autonomous Agents",
    highlightTitle: "Generative AI, RAG & <strong>AI Agents</strong>",
    shortDesc:
      "Production LLM copilots, tenant-isolated RAG knowledge bases, and autonomous workflow agents.",
    heroDesc:
      "Turn enterprise knowledge and operational workflows into intelligent AI systems with strict data privacy, deterministic guardrails, and measurable ROI.",
    statVal: "10x",
    statLabel: "Workflow Surge",
    highlights: [
      "Tenant-Isolated RAG Knowledge Bases",
      "PII Redaction & Guardrail Governance",
      "Autonomous Multi-Step AI Agents",
    ],
    capabilities: [
      {
        title: "Enterprise RAG Copilots",
        desc: "Connect LLMs securely to internal docs, tickets, and databases with citations.",
        tag: "RAG",
      },
      {
        title: "Autonomous AI Workflows",
        desc: "Multi-step AI agents for triage, document extraction, and report generation.",
        tag: "Agents",
      },
      {
        title: "Model Fine-Tuning & Eval",
        desc: "Domain-specific fine-tuning with automated accuracy and hallucination benchmarks.",
        tag: "LLM",
      },
      {
        title: "AI Gateway & Guardrails",
        desc: "Role-based access, PII redaction, token cost caps, and full audit logging.",
        tag: "Governance",
      },
      {
        title: "Predictive ML Models",
        desc: "Demand forecasting, churn prediction, and anomaly detection pipelines.",
        tag: "ML",
      },
      {
        title: "Conversational Support Bots",
        desc: "Omnichannel web and mobile AI assistants integrated with your CRM/ERP.",
        tag: "CX",
      },
    ],
    techStack: [
      { name: "Python & FastAPI", icon: "FaPython", color: "text-[#3776AB]", category: "AI Backend" },
      { name: "LLM & RAG Agents", icon: "FaRobot", color: "text-primary", category: "Agentic AI" },
      { name: "Vector Databases", icon: "FaDatabase", color: "text-[#336791]", category: "pgvector" },
      { name: "Neural & ML Models", icon: "FaBrain", color: "text-[#F38020]", category: "PyTorch" },
      { name: "Docker GPU Pods", icon: "FaDocker", color: "text-[#2496ED]", category: "Inference" },
      { name: "AWS & GCP AI", icon: "FaAws", color: "text-[#FF9900]", category: "LLMOps" },
    ],
    process: [
      {
        step: "01",
        title: "AI Use-Case & Data Audit",
        desc: "Identify high-ROI workflows and prepare clean, governed knowledge sources.",
      },
      {
        step: "02",
        title: "RAG & Guardrail Engineering",
        desc: "Build retrieval pipelines, tenant isolation, and evaluation test suites.",
      },
      {
        step: "03",
        title: "Production LLMOps",
        desc: "Deploy with latency monitoring, feedback loops, and cost optimization.",
      },
    ],
  },
  {
    slug: "data-analytics",
    badge: "Data Analytics & BI",
    icon: "FaChartSimple",
    title: "Enterprise Data Analytics & Executive BI Dashboards",
    highlightTitle: "Data Engineering & <strong>Executive BI</strong>",
    shortDesc:
      "Real-time PowerBI & Tableau dashboards backed by scalable Snowflake and BigQuery warehouses.",
    heroDesc:
      "Unify fragmented data silos into a single source of truth with automated ETL/ELT pipelines, cloud data warehouses, and real-time executive reporting.",
    statVal: "Millions",
    statLabel: "Rows/Sec Processed",
    highlights: [
      "Unified Snowflake & BigQuery Warehouses",
      "Real-Time PowerBI & Tableau Reporting",
      "Automated dbt & Airflow ETL Pipelines",
    ],
    capabilities: [
      {
        title: "Executive BI Dashboards",
        desc: "Interactive PowerBI, Tableau, and Looker dashboards for leadership KPIs.",
        tag: "BI",
      },
      {
        title: "Cloud Data Warehousing",
        desc: "Scalable Snowflake, BigQuery, and Redshift architectures built for speed.",
        tag: "Warehouse",
      },
      {
        title: "Automated ETL / ELT Pipelines",
        desc: "Reliable dbt and Airflow ingestion from ERPs, CRMs, and event streams.",
        tag: "ETL",
      },
      {
        title: "Real-Time Streaming Analytics",
        desc: "Sub-second operational telemetry and live customer behavior tracking.",
        tag: "Streaming",
      },
      {
        title: "Data Governance & Quality",
        desc: "Automated schema checks, lineage tracking, and PII compliance.",
        tag: "Governance",
      },
      {
        title: "Self-Service Analytics",
        desc: "Clean semantic layers empowering business teams without SQL bottlenecks.",
        tag: "Self-Serve",
      },
    ],
    techStack: [
      { name: "Snowflake & Postgres", icon: "FaDatabase", color: "text-[#336791]", category: "Warehouse" },
      { name: "Google BigQuery", icon: "FaGoogle", color: "text-[#4285F4]", category: "Cloud Data" },
      { name: "PowerBI & Tableau", icon: "FaChartBar", color: "text-[#FF9900]", category: "BI Visuals" },
      { name: "Python & dbt", icon: "FaPython", color: "text-[#3776AB]", category: "ETL/ELT" },
      { name: "Real-Time Telemetry", icon: "FaChartLine", color: "text-primary", category: "Streaming" },
      { name: "Azure Data Factory", icon: "FaMicrosoft", color: "text-[#00A4EF]", category: "Pipelines" },
    ],
    process: [
      {
        step: "01",
        title: "Data Source Mapping",
        desc: "Inventory siloed databases, SaaS APIs, and KPI definitions.",
      },
      {
        step: "02",
        title: "Warehouse & dbt Modeling",
        desc: "Build automated ingestion pipelines and tested dimensional data models.",
      },
      {
        step: "03",
        title: "BI Rollout & Enablement",
        desc: "Launch executive dashboards with scheduled refreshes and team training.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    badge: "Cybersecurity & VAPT",
    icon: "FaLock",
    title: "Zero-Trust Cybersecurity, VAPT Audits & Defense",
    highlightTitle: "Zero-Trust Security & <strong>VAPT Audits</strong>",
    shortDesc:
      "Web, mobile & cloud penetration testing, DevSecOps automation, and ISO 27001 / SOC 2 readiness.",
    heroDesc:
      "Protect your applications, APIs, and cloud infrastructure against modern threats with proactive VAPT testing, Zero-Trust IAM, and continuous compliance.",
    statVal: "Zero",
    statLabel: "Critical Vulnerabilities",
    highlights: [
      "OWASP Top 10 & Business Logic VAPT",
      "ISO 27001 & SOC 2 Audit Readiness",
      "Automated SAST/DAST DevSecOps Gates",
    ],
    capabilities: [
      {
        title: "Web, Mobile & API VAPT",
        desc: "Manual and automated penetration testing against OWASP Top 10 & business logic flaws.",
        tag: "VAPT",
      },
      {
        title: "Zero-Trust Architecture",
        desc: "Least-privilege IAM, MFA, micro-segmentation, and encrypted secrets rotation.",
        tag: "Zero-Trust",
      },
      {
        title: "DevSecOps CI/CD Gates",
        desc: "Automated SAST, DAST, container scanning, and dependency vulnerability checks.",
        tag: "DevSecOps",
      },
      {
        title: "ISO 27001 & SOC 2 Readiness",
        desc: "Technical controls, audit evidence automation, and remediation roadmaps.",
        tag: "Compliance",
      },
      {
        title: "Cloud Security Posture (CSPM)",
        desc: "Hardening AWS, Azure, and GCP accounts, WAF rules, and DDoS protection.",
        tag: "Cloud Sec",
      },
      {
        title: "24/7 Threat Monitoring",
        desc: "SIEM alerting, incident response playbooks, and rapid patch management.",
        tag: "SOC",
      },
    ],
    techStack: [
      { name: "Cloudflare Zero-Trust", icon: "FaCloudflare", color: "text-[#F38020]", category: "Edge WAF" },
      { name: "IAM & Encryption", icon: "FaLock", color: "text-primary", category: "Identity" },
      { name: "GitLab DevSecOps", icon: "FaGitlab", color: "text-[#FC6D26]", category: "SAST/DAST" },
      { name: "AWS Security Hub", icon: "FaAws", color: "text-[#FF9900]", category: "Cloud Sec" },
      { name: "OWASP VAPT Suite", icon: "FaShieldHalved", color: "text-[#3DDC84]", category: "Pen-Testing" },
      { name: "SIEM & Audit Logs", icon: "FaTerminal", color: "text-white", category: "24/7 SOC" },
    ],
    process: [
      {
        step: "01",
        title: "Threat & Attack Surface Audit",
        desc: "Comprehensive reconnaissance and vulnerability assessment across apps & cloud.",
      },
      {
        step: "02",
        title: "Remediation & Hardening",
        desc: "Patch findings, enforce Zero-Trust IAM, and embed DevSecOps gates.",
      },
      {
        step: "03",
        title: "Re-Testing & Certification",
        desc: "Verify fixes with clean VAPT reports and continuous compliance monitoring.",
      },
    ],
  },
  {
    slug: "qa-testing",
    badge: "Testing & QA",
    icon: "FaShieldHalved",
    title: "Automated Testing, QA & Performance Engineering",
    highlightTitle: "Automated QA & <strong>Performance Testing</strong>",
    shortDesc:
      "End-to-end Playwright & Cypress automation, API load testing, and continuous regression suites.",
    heroDesc:
      "Ship every release with confidence using deterministic end-to-end test automation, cross-browser/device validation, and high-concurrency load testing.",
    statVal: "99.8%",
    statLabel: "Defect-Free Releases",
    highlights: [
      "Flake-Free Playwright & Cypress Suites",
      "High-Concurrency k6 Load Benchmarks",
      "WCAG Accessibility & Cross-Device QA",
    ],
    capabilities: [
      {
        title: "E2E Web & Mobile Automation",
        desc: "Reliable Playwright, Cypress, and Appium test suites integrated into CI/CD.",
        tag: "E2E",
      },
      {
        title: "API & Contract Testing",
        desc: "Automated REST and GraphQL payload validation, auth checks, and edge cases.",
        tag: "API QA",
      },
      {
        title: "Load & Stress Testing",
        desc: "Simulate thousands of concurrent users with k6 and JMeter before launch.",
        tag: "Performance",
      },
      {
        title: "Cross-Browser & Device QA",
        desc: "Verify pixel-perfect responsiveness across iOS, Android, and desktop browsers.",
        tag: "Compatibility",
      },
      {
        title: "Accessibility (WCAG) Audits",
        desc: "Automated and manual screen-reader, keyboard, and contrast verification.",
        tag: "A11y",
      },
      {
        title: "Regression & Release Sign-Off",
        desc: "Dedicated QA engineers managing staging sign-offs and bug triage.",
        tag: "QA Ops",
      },
    ],
    techStack: [
      { name: "Playwright & Cypress", icon: "FaCheckDouble", color: "text-[#3DDC84]", category: "E2E Web" },
      { name: "Appium Mobile QA", icon: "FaMobileScreen", color: "text-[#54C5F8]", category: "Mobile QA" },
      { name: "k6 Load Testing", icon: "FaGaugeHigh", color: "text-primary", category: "Performance" },
      { name: "Bug & Regression", icon: "FaBug", color: "text-[#FF5353]", category: "Triage" },
      { name: "API Test Suites", icon: "FaCode", color: "text-[#FF9900]", category: "Contracts" },
      { name: "GitHub Actions QA", icon: "FaGithub", color: "text-white", category: "CI Gates" },
    ],
    process: [
      {
        step: "01",
        title: "Test Strategy & Coverage Plan",
        desc: "Map critical user journeys, API contracts, and performance SLAs.",
      },
      {
        step: "02",
        title: "Automation Suite Build",
        desc: "Implement fast, flake-free automated tests running on every pull request.",
      },
      {
        step: "03",
        title: "Load & Release Verification",
        desc: "Run stress benchmarks and deliver clear QA sign-off reports per sprint.",
      },
    ],
  },
];
