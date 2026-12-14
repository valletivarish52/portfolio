// Central content file. Edit this to update the portfolio.
export const PROFILE = {
  firstName: "Varish",
  lastName: "Valleti",
  role: "Backend Engineer, Insurance Platforms",
  availability: "Open to work",
  tagline:
    "I've spent over two years at Monocept building Axis Max Life's policy platforms. The slowest policy searches used to take 15 seconds; I got them under 3.",
  location: "Hyderabad, India",
  email: "varishvalleti52@gmail.com",
  phone: "+91 8919504427",
  links: {
    github: "https://github.com/valletivarish",
    linkedin: "https://linkedin.com/in/valletivarish",
    leetcode: "https://leetcode.com/u/varishvalleti52",
  },
};

export const ACHIEVEMENTS = [
  {
    stat: "80%",
    dir: "faster",
    label: "The slowest policy searches dropped from 15 seconds to under 3.",
  },
  {
    stat: "3000+",
    dir: "records restored",
    label: "I fixed a live data-mapping bug and restored the affected policies.",
  },
  {
    stat: "50%",
    dir: "fewer errors",
    label: "My team halved production exceptions, and I was part of that work.",
  },
  {
    stat: "600+",
    dir: "findings resolved",
    label: "I cleared SonarQube code-quality issues across the codebase.",
  },
];

export const EXPERIENCE = [
  {
    company: "Monocept",
    role: "Software Engineer",
    meta: "Client: Axis Max Life Insurance · Hyderabad",
    period: "Nov 2024 - Present",
    summary:
      "I built the systems Axis Max Life uses to set up new insurance products and to search policies. Now I'm building policy reinstatement, the process that brings a lapsed policy back, across the underwriting platform. New products launch without a code release, the slowest searches take under 3 seconds instead of 15, and I look after my own systems in production.",
  },
  {
    company: "Monocept",
    role: "Software Intern",
    meta: "Remote",
    period: "May 2024 - Nov 2024",
    summary:
      "I built a banking application on Spring Boot and MySQL with JWT-secured REST APIs and role-based access. It handles fund transfers with balance checks, paginated transaction history, and PDF passbooks sent by email.",
  },
];

export interface WorkItem {
  name: string;
  kind: string;
  desc: string;
  stack: string[];
  year: string;
  seed: number;
  tint: string;
  liveRepo?: string;
  caseStudy: {
    overview?: string;
    problem?: string;
    approach?: string;
    outcome?: string;
    points?: string[];
    flows?: { title: string; steps: string[] }[];
  };
  link?: string;
  /** Live site shown as an embedded preview in place of the flow-field art. */
  preview?: string;
  /** Screenshot shown while the live preview loads. */
  poster?: string;
  /** Vertical phone recording shown in place of the flow-field art. */
  video?: string;
}

export const WORK: WorkItem[] = [
  {
    name: "MPro",
    kind: "Policy onboarding and search · Axis Max Life",
    desc: "Axis Max Life launches and issues insurance policies on this platform. I converted its product rules into configuration, removed 3 to 4 database calls from every policy, and reduced the slowest searches from 15 seconds to under 3.",
    stack: ["Spring Boot", "MongoDB", "AWS S3", "CloudFront", "Redis"],
    year: "2025",
    seed: 47,
    tint: "205, 230, 75",
    caseStudy: {
      overview:
        "This is the platform Axis Max Life uses to issue policies. I work on product onboarding, policy retrieval and partner integrations, and I look after what I build once it is in production.",
      problem:
        "Product rules lived in code and the database, so every new insurance product needed a release, and each policy spent 3 to 4 database calls on plan assignment alone. The slowest policy searches scanned entire collections and took up to 15 seconds.",
      approach:
        "I turned the Excel business rules into JSON configuration, served from S3 through CloudFront, and rebuilt onboarding for retail and group insurance so it reads that configuration instead of code. For search, I replaced full-collection scans with MongoDB nested-document indexes and made the external API calls run in parallel. Customers retrieve a policy after an OTP check that runs on Redis.",
      outcome:
        "All 12 products now launch through configuration, with no code release. Every policy makes 3 to 4 fewer database calls, and the slowest searches return in under 3 seconds instead of 15. The wider modernization program this work was part of nearly halved the time it takes to launch a new product.",
      points: [
        "I developed rate-limited partner APIs that expose premium and benefit calculations and generate benefit-illustration PDFs for fintech and aggregator platforms.",
        "I own these systems in production, from hotfixes through CI/CD and monitoring across GitLab, Jenkins, Kibana and CloudWatch.",
        "I resolved a production data-mapping incident that affected 3000+ policies and restored the data.",
      ],
    },
  },
  {
    name: "Dolphin",
    kind: "Underwriting and policy reinstatement · Axis Max Life · In progress",
    desc: "I'm building backend support for bringing lapsed policies back on Axis Max Life's underwriting platform. I extended 15 APIs across 7 microservices, built the decision flows for payment checks, cancellations and counter offers, and I'm designing the integration with an AI underwriting service.",
    stack: ["Java", "Spring Boot", "AWS SQS", "DynamoDB", "S3"],
    year: "2026",
    seed: 521,
    tint: "127, 224, 195",
    caseStudy: {
      overview:
        "I've worked on Axis Max Life's underwriting platform since September 2025. Since July 2026 my main work has been reinstatement: letting a lapsed policy come back through the same underwriting checks a new policy goes through.",
      problem:
        "Underwriting was built for new policies. A reinstatement case needs its own tables, document types, payment and fund checks, and decisions such as a counter offer, and it has to pass through services that other teams already depend on.",
      approach:
        "I extended 15 APIs across 7 microservices, including document management, policy administration, payment status, cancellation and the data push to the core policy system. I added the reinstatement inputs to the medical, financial and risk rules, built the decision flows, and added validation for the new document types and mandatory fields.",
      outcome:
        "The work is still in progress. Alongside it I fix production and test-environment defects, such as policies stuck at an underwriting step or a premium hold applied when the funds were enough, and I patch security issues that scans find in libraries like Tomcat, Netty, Spring and Jackson.",
      flows: [
        {
          title: "How a reinstatement case moves",
          steps: [
            "The workflow system sends a reinstatement request, and a case is opened for underwriting.",
            "Medical, financial, risk and proposal rules run on the case.",
            "A decision comes back: clear the case, refer it, or make a counter offer.",
            "Payment and fund checks run.",
            "The result goes to the core policy system, and a callback tells the workflow system.",
          ],
        },
        {
          title: "AI underwriting call, in design",
          steps: [
            "Check the mandatory fields and create a correlation ID.",
            "Upload the documents to S3 and send the AI service the data with the S3 paths.",
            "The AI service acknowledges at once. A temporary failure is retried with the same correlation ID.",
            "The result arrives later on SQS, is matched by correlation ID, and duplicates are ignored.",
            "The decision goes back to the workflow system in a callback.",
          ],
        },
      ],
      points: [
        "The AI service assesses each proposal from a request of over 1,000 fields, which is why the call is split into an instant acknowledgement and a later result.",
        "I also helped design an AI face-match check that compares customer photos with their identity documents.",
        "I plan releases that span several services and trace production issues through CloudWatch and OpenSearch logs.",
      ],
    },
  },
  {
    name: "HRVoice",
    kind: "AI screening calls for hiring · Live product",
    desc: "HRVoice phones job applicants, asks the hiring team's must-ask questions and sends back every answer with the recording, transcript and a summary. It is live and open for sign-up at nexstopp.com.",
    stack: [],
    year: "2026",
    seed: 0,
    tint: "205, 230, 75",
    caseStudy: {},
    link: "https://nexstopp.com/",
    preview: "https://nexstopp.com/",
    poster: "images/hrvoice.jpg",
  },
  {
    name: "Spot",
    kind: "City app for plans and dating · Personal project",
    desc: "Spot is an app for meeting people in your own city, with two modes. In Friends you join plans that have a fixed number of spots and chat in live rooms by area. In Dating you match with someone and invite them to a real place and time from the chat.",
    stack: ["Next.js", "TypeScript", "MongoDB", "MapLibre GL", "Playwright"],
    year: "2026",
    seed: 389,
    tint: "232, 92, 120",
    video: "images/spot.mp4",
    poster: "images/spot-poster.jpg",
    caseStudy: {
      overview:
        "I've built Spot on my own since June 2026, across 133 commits. It runs on Next.js and MongoDB, with maps from MapLibre and OpenStreetMap.",
      problem:
        "Most social apps keep people scrolling. I wanted one where every screen leads to meeting someone: a plan with a start time and a seat count, a room for the area you're in, or a date with a place and time already picked.",
      approach:
        "Every feature ships in code but is switched on from a founder console, with no deploy. There are about 40 feature flags, and each one resolves in order from user to cohort, neighbourhood, city and then global, with percentage rollouts. Categories, filters and copy live in JSON config that is validated with Zod and versioned, so a new category shows up across the app without a code change.",
      outcome:
        "Both modes work end to end. Vitest covers flag resolution and config validation, and Playwright runs the core flows against a database snapshot that is restored when the run ends.",
    },
  },
  {
    name: "Guardian Life Assurance",
    kind: "Personal project · Full-stack insurance system",
    desc: "I built an insurance management system where policies move through their lifecycle automatically and each user role can only reach what it is allowed to. It also has analytics dashboards.",
    stack: ["Spring Boot", "React", "MySQL", "Spring Security"],
    year: "2024",
    seed: 172,
    tint: "127, 180, 230",
    caseStudy: {
      problem:
        "Insurance operations usually span disconnected tools: one system for policies, another for claims, spreadsheets for reporting, and no consistent access control across them.",
      approach:
        "I built one system on Spring Boot, React and MySQL. Spring Security and JWT control what each role can access, a policy moves through its workflow automatically from the proposal stage, and indexed queries keep the reports fast.",
      outcome:
        "It handles policies, customers and analytics dashboards in one place, and the reports stay fast as the data grows.",
    },
    link: "https://github.com/valletivarish/guardian_life_assurance",
  },
  {
    name: "Buyzaar Product MS",
    kind: "E-commerce microservice",
    desc: "I built the product catalog service for an online store so it can be deployed and scaled on its own, behind an API gateway.",
    stack: ["Java", "Spring Boot", "Microservices"],
    year: "2026",
    seed: 233,
    tint: "230, 179, 102",
    caseStudy: {
      problem:
        "When the catalog lives inside a monolith, you can't scale it or release it without the rest of the store.",
      approach:
        "I moved the product domain into its own Spring Boot service with REST APIs for catalog operations, and its configuration comes from a config server. It is built to run behind an API gateway.",
      outcome:
        "The service deploys on its own and sits behind the gateway next to the cart and order services.",
    },
    link: "https://github.com/valletivarish/buyzaar-product-ms",
  },
];

export const STACK_LINE =
  "Java / Spring Boot / Microservices / AWS / MongoDB / DynamoDB / Redis / Kafka / MySQL / Docker / Jenkins";

export const RESUME_FILE = "Varish_Valleti_Resume.pdf";

export const SKILLS = [
  { group: "Languages", items: ["Java", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    group: "Backend",
    items: ["Spring Boot", "Spring Security", "Microservices", "REST APIs", "Spring Data JPA", "Hibernate", "JWT"],
  },
  { group: "Data", items: ["MySQL", "MongoDB", "Redis"] },
  { group: "Cloud & AWS", items: ["EC2", "S3", "RDS", "CloudFront", "CloudWatch", "IAM", "Parameter Store"] },
  {
    group: "Tooling",
    items: ["Docker", "Jenkins", "GitLab", "Maven", "JUnit", "Mockito", "Kibana", "Dynatrace", "SonarQube"],
  },
];

export const EDUCATION = {
  school: "Anurag University",
  degree: "B.Tech in Artificial Intelligence",
  period: "2020 - 2024",
  note: "CGPA 7.9 · Hyderabad, India",
};

export const CERTS = [
  { name: "Claude Certified Developer, Foundations", issuer: "Anthropic", date: "Dec 2026", url: "https://www.credly.com/badges/89418c1b-0d9c-49c8-97bc-2e51747f0739", img: "certs/claude.jpg" },
  { name: "Master Microservices with Spring Boot and Spring Cloud", issuer: "Udemy", date: "Jul 2025", url: "https://www.udemy.com/certificate/UC-2cb47ef4-2dab-4019-a38e-e1c24551d128/", img: "certs/2cb47ef4-2dab-4019-a38e-e1c24551d128.jpg" },
  { name: "Spring Boot and Apache Kafka, The Practical Guide", issuer: "Udemy", date: "Jul 2025", url: "https://www.udemy.com/certificate/UC-604918ec-2ee3-4254-bf17-9f95e33f3e4c/", img: "certs/604918ec-2ee3-4254-bf17-9f95e33f3e4c.jpg" },
  { name: "SOLID Principles: Software Architecture and Design", issuer: "Udemy", date: "Jun 2025", url: "https://ude.my/UC-673c0fbc-7586-40e5-9078-4ed0ee912669", img: "certs/673c0fbc-7586-40e5-9078-4ed0ee912669.jpg" },
  { name: "Application Security, The Complete Guide", issuer: "Udemy", date: "Jan 2025", url: "https://ude.my/UC-76113b1d-db06-4437-b872-d6326a35579b", img: "certs/76113b1d-db06-4437-b872-d6326a35579b.jpg" },
];

export const AWARD =
  "Axis Max Life Insurance gave me its Excellence Award for FY25-26. Senior leadership recognised my work on a 12-product modernization program that nearly halved the time it takes to launch a new product.";
