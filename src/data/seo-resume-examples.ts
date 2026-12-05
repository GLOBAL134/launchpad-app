export type ResumeCategory =
  | "all"
  | "sales"
  | "marketing"
  | "finance_legal"
  | "management_hr_logistics"
  | "it";

export interface SeoResumeExample {
  category: ResumeCategory;
  slug: string;
  roleRu: string;
  roleEn: string;
  level: string;
  salaryRangeRu: string;
  salaryRangeEn: string;
  demandBadge: string;
  metaDescriptionRu: string;
  metaDescriptionEn: string;
  beforeScore: number;
  afterScore: number;
  breakdown: {
    hardSkills: number;
    quantMetrics: number;
    softSkills: number;
    atsLayout: number;
  };
  flawsRu: string[];
  flawsEn: string[];
  improvementsRu: string[];
  improvementsEn: string[];
  targetSkills: string[];
  sampleJobSnippetRu: string;
  sampleJobSnippetEn: string;
  beforeResumeTextRu: string;
  beforeResumeTextEn: string;
  afterResumeTextRu: string;
  afterResumeTextEn: string;
}

export const SEO_RESUME_EXAMPLES: SeoResumeExample[] = [
  {
    slug: "backend-engineer",
    category: "it",
    roleRu: "Senior / Middle Backend Engineer (Go, Python, PostgreSQL)",
    roleEn: "Senior / Middle Backend Engineer (Go, Python, PostgreSQL)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$4,500 — $7,500 / month",
    salaryRangeEn: "$4,500 — $7,500 / month",
    demandBadge: "🔥 #1 by job volume (85% ATS filtering)",
    metaDescriptionRu: "Backend Developer resume case study with ATS audit breakdown. Learn how to boost resume match from 60% to 95% using the XYZ formula and exact keywords for Go, PostgreSQL, Kafka.",
    metaDescriptionEn: "Backend Developer resume case study with ATS audit breakdown. Learn how to boost resume match from 60% to 95% using the XYZ formula and exact keywords for Go, PostgreSQL, Kafka.",
    beforeScore: 60,
    afterScore: 95,
    breakdown: {
      hardSkills: 53,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Vague responsibility verbs: 'worked on backend services', 'wrote SQL queries' without quantifiable metrics.",
      "Missing critical keywords from job specs: gRPC, Kafka, Docker, Kubernetes, Prometheus, Redis.",
      "Two-column Canva layout with graphics and progress bars breaking Workday and Taleo OCR."
    ],
    flawsEn: [
      "Vague responsibility verbs: 'worked on backend services', 'wrote SQL queries' without quantifiable metrics.",
      "Missing critical keywords from job specs: gRPC, Kafka, Docker, Kubernetes, Prometheus, Redis.",
      "Two-column Canva layout with graphics and progress bars breaking Workday and Taleo OCR."
    ],
    improvementsRu: [
      "Implemented Google XYZ formula: [Accomplished X] [measured by Y] [by doing Z] specifying latency ms and RPS throughput.",
      "100% verified hard skill coverage: Go, PostgreSQL, Kafka, gRPC, Docker, Kubernetes in project context.",
      "Converted to single-column Harvard ATS standard for 100% machine readability."
    ],
    improvementsEn: [
      "Implemented Google XYZ formula: [Accomplished X] [measured by Y] [by doing Z] specifying latency ms and RPS throughput.",
      "100% verified hard skill coverage: Go, PostgreSQL, Kafka, gRPC, Docker, Kubernetes in project context.",
      "Converted to single-column Harvard ATS standard for 100% machine readability."
    ],
    targetSkills: ["Go (Golang)", "PostgreSQL", "Kafka", "gRPC", "Docker", "Kubernetes", "Redis", "Highload", "Prometheus", "CI/CD"],
    sampleJobSnippetRu: "Requirements: 3+ years commercial Go engineering. Deep PostgreSQL knowledge (index optimization, transactions, partitioning). Hands-on experience with Kafka or RabbitMQ. Microservices architecture, gRPC, Docker, Kubernetes. Experience profiling high-throughput services (10k+ RPS).",
    sampleJobSnippetEn: "Requirements: 3+ years commercial Go engineering. Deep PostgreSQL knowledge (index optimization, transactions, partitioning). Hands-on experience with Kafka or RabbitMQ. Microservices architecture, gRPC, Docker, Kubernetes. Experience profiling high-throughput services (10k+ RPS).",
    beforeResumeTextRu: `Ivan Smirnov — Backend Engineer
Email: ivan.smirnov@example.com | Telegram: @ivan_smirnov | Remote

About:
Passionate backend engineer with 4 years of experience. Enjoy writing clean code and learning new tech.

Work Experience:
Fintech Company (2022 — Present)
Backend Engineer
— Developed backend for payment service
— Wrote database queries and fixed bugs
— Participated in standups and code reviews
— Documented APIs

Web Studio (2020 — 2022)
Junior / Middle Developer
— Built websites and client integrations
— Configured servers and databases
— Handled production incidents

Skills:
Go, Python, SQL, Git, Linux`,
    beforeResumeTextEn: `Ivan Smirnov — Backend Engineer
Email: ivan.smirnov@example.com | Telegram: @ivan_smirnov | Remote

About:
Passionate backend engineer with 4 years of experience. Enjoy writing clean code and learning new tech.

Work Experience:
Fintech Company (2022 — Present)
Backend Engineer
— Developed backend for payment service
— Wrote database queries and fixed bugs
— Participated in standups and code reviews
— Documented APIs

Web Studio (2020 — 2022)
Junior / Middle Developer
— Built websites and client integrations
— Configured servers and databases
— Handled production incidents

Skills:
Go, Python, SQL, Git, Linux`,
    afterResumeTextRu: `Ivan Smirnov
Senior Backend Engineer (Go / PostgreSQL / Highload)
Remote / Relocation | +1 (415) 555-0100 | ivan.smirnov@example.com | github.com/ivansmirnov | linkedin.com/in/ivansmirnov

PROFESSIONAL SUMMARY
Backend Software Engineer with 4+ years of experience designing fault-tolerant distributed systems and microservices in Go and Python. Expertise in high-throughput transactional architectures, Kafka event streams, and PostgreSQL performance tuning for 15,000+ RPS workloads. Proven track record of cutting API P99 latency by 42% while upholding 99.99% uptime.

TECHNICAL SKILLS
— Languages: Go (Golang), Python (FastAPI), Bash
— Databases & Storage: PostgreSQL (EXPLAIN ANALYZE, indexing, partitioning), Redis, ClickHouse
— Streaming & Protocols: Apache Kafka (Event Sourcing, Outbox pattern), gRPC (Protobuf), REST, WebSockets
— Cloud & DevOps: Docker, Kubernetes, Helm, CI/CD (GitHub Actions, GitLab), Prometheus, Grafana, OpenTelemetry

WORK EXPERIENCE

Fintech Global Gateway — Remote
Senior Backend Engineer | 2022 — Present
— Architected core billing and checkout microservices in Go & gRPC, handling 14,500 RPS with P99 latency under 38ms.
— Tuned PostgreSQL schema and query execution plans across 1.8 TB dataset, reducing analytical query duration from 4.2s to 140ms.
— Built reliable transactional event pipeline using Apache Kafka and Outbox pattern, eliminating message loss and cutting duplicate retries to 0.00%.
— Accelerated CI/CD delivery pipeline by 58% through optimized multi-stage Docker caching and parallelized test runner.

Web Platform Innovations — Remote
Middle Backend Developer | 2020 — 2022
— Developed 6 microservices for auth and push notifications using Go and Redis, supporting 850,000 active mobile users.
— Integrated Prometheus metrics and Grafana alerts, reducing MTTR from 45 minutes to 7 minutes.

EDUCATION & CERTIFICATIONS
— Stanford University, B.S. in Computer Science, 2020
— Certified Kubernetes Application Developer (CKAD), Linux Foundation`,
    afterResumeTextEn: `Ivan Smirnov
Senior Backend Engineer (Go / PostgreSQL / Highload)
Remote / Relocation | +1 (415) 555-0100 | ivan.smirnov@example.com | github.com/ivansmirnov | linkedin.com/in/ivansmirnov

PROFESSIONAL SUMMARY
Backend Software Engineer with 4+ years of experience designing fault-tolerant distributed systems and microservices in Go and Python. Expertise in high-throughput transactional architectures, Kafka event streams, and PostgreSQL performance tuning for 15,000+ RPS workloads. Proven track record of cutting API P99 latency by 42% while upholding 99.99% uptime.

TECHNICAL SKILLS
— Languages: Go (Golang), Python (FastAPI), Bash
— Databases & Storage: PostgreSQL (EXPLAIN ANALYZE, indexing, partitioning), Redis, ClickHouse
— Streaming & Protocols: Apache Kafka (Event Sourcing, Outbox pattern), gRPC (Protobuf), REST, WebSockets
— Cloud & DevOps: Docker, Kubernetes, Helm, CI/CD (GitHub Actions, GitLab), Prometheus, Grafana, OpenTelemetry

WORK EXPERIENCE

Fintech Global Gateway — Remote
Senior Backend Engineer | 2022 — Present
— Architected core billing and checkout microservices in Go & gRPC, handling 14,500 RPS with P99 latency under 38ms.
— Tuned PostgreSQL schema and query execution plans across 1.8 TB dataset, reducing analytical query duration from 4.2s to 140ms.
— Built reliable transactional event pipeline using Apache Kafka and Outbox pattern, eliminating message loss and cutting duplicate retries to 0.00%.
— Accelerated CI/CD delivery pipeline by 58% through optimized multi-stage Docker caching and parallelized test runner.

Web Platform Innovations — Remote
Middle Backend Developer | 2020 — 2022
— Developed 6 microservices for auth and push notifications using Go and Redis, supporting 850,000 active mobile users.
— Integrated Prometheus metrics and Grafana alerts, reducing MTTR from 45 minutes to 7 minutes.

EDUCATION & CERTIFICATIONS
— Stanford University, B.S. in Computer Science, 2020
— Certified Kubernetes Application Developer (CKAD), Linux Foundation`
  },
  {
    slug: "frontend-engineer",
    category: "it",
    roleRu: "Senior / Middle Frontend Engineer (React, TypeScript, Next.js)",
    roleEn: "Senior / Middle Frontend Engineer (React, TypeScript, Next.js)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$4,000 — $7,000 / month",
    salaryRangeEn: "$4,000 — $7,000 / month",
    demandBadge: "⚡ 78% of jobs require Next.js and Web Vitals optimization",
    metaDescriptionRu: "Frontend Developer resume case study with ATS optimization. Before and after audit: boost match score to 94% with Web Vitals metrics, TypeScript, React, and Next.js.",
    metaDescriptionEn: "Frontend Developer resume case study with ATS optimization. Before and after audit: boost match score to 94% with Web Vitals metrics, TypeScript, React, and Next.js.",
    beforeScore: 58,
    afterScore: 94,
    breakdown: {
      hardSkills: 52,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Focus on basic slicing ('created UI pages', 'made responsive layouts') instead of frontend architecture and performance metrics.",
      "Zero mention of Core Web Vitals (LCP, FID, CLS) or bundle size reductions.",
      "Skill rating bars and multi-column graphics completely dropped by ATS parser."
    ],
    flawsEn: [
      "Focus on basic slicing ('created UI pages', 'made responsive layouts') instead of frontend architecture and performance metrics.",
      "Zero mention of Core Web Vitals (LCP, FID, CLS) or bundle size reductions.",
      "Skill rating bars and multi-column graphics completely dropped by ATS parser."
    ],
    improvementsRu: [
      "Quantified impact: improved LCP by 1.4s, reduced JS bundle size by 38%, increased mobile conversion by 22%.",
      "Full coverage of modern requirements: React, TypeScript strict mode, Next.js App Router, Zustand, Tailwind CSS, Playwright.",
      "Clean single-column layout parsing smoothly into Taleo, Greenhouse, and Workday."
    ],
    improvementsEn: [
      "Quantified impact: improved LCP by 1.4s, reduced JS bundle size by 38%, increased mobile conversion by 22%.",
      "Full coverage of modern requirements: React, TypeScript strict mode, Next.js App Router, Zustand, Tailwind CSS, Playwright.",
      "Clean single-column layout parsing smoothly into Taleo, Greenhouse, and Workday."
    ],
    targetSkills: ["React", "TypeScript", "Next.js", "Core Web Vitals", "Zustand / Redux Toolkit", "Tailwind CSS", "Playwright", "Webpack / Vite", "REST / GraphQL", "SSR / ISR"],
    sampleJobSnippetRu: "Requirements: 3+ years in commercial React & TypeScript. Strong Next.js experience (App Router, Server Components). Deep understanding of Core Web Vitals and render profiling. State management (Zustand or Redux Toolkit). Testing with Jest, RTL, Playwright.",
    sampleJobSnippetEn: "Requirements: 3+ years in commercial React & TypeScript. Strong Next.js experience (App Router, Server Components). Deep understanding of Core Web Vitals and render profiling. State management (Zustand or Redux Toolkit). Testing with Jest, RTL, Playwright.",
    beforeResumeTextRu: `Anna Vasilyeva — Frontend Developer
Email: anna.frontend@example.com | Remote

Summary:
Frontend developer with 3 years experience. Passionate about clean UI and modern tech. Building responsive websites with React.

Work:
Digital Agency (2022 — Present)
Frontend Developer
— Coded designs from Figma
— Built components with React & TypeScript
— Managed app state
— Fixed styling bugs

Startup Lab (2021 — 2022)
Junior Frontend
— Built web app pages
— Connected backend APIs
— Optimized responsive layouts

Skills:
HTML, CSS, JavaScript, React, Git`,
    beforeResumeTextEn: `Anna Vasilyeva — Frontend Developer
Email: anna.frontend@example.com | Remote

Summary:
Frontend developer with 3 years experience. Passionate about clean UI and modern tech. Building responsive websites with React.

Work:
Digital Agency (2022 — Present)
Frontend Developer
— Coded designs from Figma
— Built components with React & TypeScript
— Managed app state
— Fixed styling bugs

Startup Lab (2021 — 2022)
Junior Frontend
— Built web app pages
— Connected backend APIs
— Optimized responsive layouts

Skills:
HTML, CSS, JavaScript, React, Git`,
    afterResumeTextRu: `Anna Vasilyeva
Senior Frontend Engineer (React / TypeScript / Next.js)
Remote | +1 (415) 555-0111 | anna.vasilyeva@example.com | github.com/annavas | linkedin.com/in/annavas

PROFESSIONAL SUMMARY
Senior Frontend Engineer with 4+ years of expertise architecting high-performance web applications using React, TypeScript, and Next.js. Specializes in Core Web Vitals optimization (LCP < 1.2s), enterprise UI libraries, and data fetching pipelines. Track record of cutting bundle sizes by 57% and boosting conversion by 18%.

TECHNICAL SKILLS
— Core: React 19, TypeScript, Next.js (App Router, Server Components), JavaScript ESNext
— State & Networking: Zustand, TanStack Query, Redux Toolkit, REST, GraphQL
— Styling & UI: Tailwind CSS, Radix UI, Storybook, CSS Modules
— Tooling & Testing: Vite, Webpack, Playwright (E2E), Jest, React Testing Library, CI/CD
— Performance: Core Web Vitals (LCP, CLS, FID), Code Splitting, Bundle Profiling

WORK EXPERIENCE

Fintech Platform Orion — Remote
Senior Frontend Engineer | 2022 — Present
— Led migration of 300k+ MAU web app to Next.js App Router and Server Components, cutting LCP from 3.4s to 1.1s (-68%).
— Designed robust data-fetching architecture using TanStack Query & Zustand, reducing redundant network requests by 44%.
— Architected reusable accessible design system on Radix UI and Tailwind in Storybook, accelerating feature delivery velocity across 4 squads by 35%.
— Introduced automated Playwright E2E testing suite in GitHub Actions, reducing customer-reported bugs by 70%.

Stream Digital Production — Remote
Middle Frontend Developer | 2021 — 2022
— Built interactive real-time analytics dashboard with Recharts and WebSockets serving 40+ enterprise accounts.
— Reduced production JS bundle size from 2.8 MB to 1.2 MB (-57%) via code splitting, route-based lazy loading, and SVG optimization.

EDUCATION
— ITMO University, B.S. in Applied Informatics, 2021`,
    afterResumeTextEn: `Anna Vasilyeva
Senior Frontend Engineer (React / TypeScript / Next.js)
Remote | +1 (415) 555-0111 | anna.vasilyeva@example.com | github.com/annavas | linkedin.com/in/annavas

PROFESSIONAL SUMMARY
Senior Frontend Engineer with 4+ years of expertise architecting high-performance web applications using React, TypeScript, and Next.js. Specializes in Core Web Vitals optimization (LCP < 1.2s), enterprise UI libraries, and data fetching pipelines. Track record of cutting bundle sizes by 57% and boosting conversion by 18%.

TECHNICAL SKILLS
— Core: React 19, TypeScript, Next.js (App Router, Server Components), JavaScript ESNext
— State & Networking: Zustand, TanStack Query, Redux Toolkit, REST, GraphQL
— Styling & UI: Tailwind CSS, Radix UI, Storybook, CSS Modules
— Tooling & Testing: Vite, Webpack, Playwright (E2E), Jest, React Testing Library, CI/CD
— Performance: Core Web Vitals (LCP, CLS, FID), Code Splitting, Bundle Profiling

WORK EXPERIENCE

Fintech Platform Orion — Remote
Senior Frontend Engineer | 2022 — Present
— Led migration of 300k+ MAU web app to Next.js App Router and Server Components, cutting LCP from 3.4s to 1.1s (-68%).
— Designed robust data-fetching architecture using TanStack Query & Zustand, reducing redundant network requests by 44%.
— Architected reusable accessible design system on Radix UI and Tailwind in Storybook, accelerating feature delivery velocity across 4 squads by 35%.
— Introduced automated Playwright E2E testing suite in GitHub Actions, reducing customer-reported bugs by 70%.

Stream Digital Production — Remote
Middle Frontend Developer | 2021 — 2022
— Built interactive real-time analytics dashboard with Recharts and WebSockets serving 40+ enterprise accounts.
— Reduced production JS bundle size from 2.8 MB to 1.2 MB (-57%) via code splitting, route-based lazy loading, and SVG optimization.

EDUCATION
— University of Washington, B.S. in Applied Informatics, 2021`
  },
  {
    slug: "qa-automation",
    category: "it",
    roleRu: "QA Automation Engineer (Python, Playwright, CI/CD)",
    roleEn: "QA Automation Engineer (Python, Playwright, CI/CD)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$3,500 — $6,000 / month",
    salaryRangeEn: "$3,500 — $6,000 / month",
    demandBadge: "🎯 82% of companies require UI + API automation in CI/CD",
    metaDescriptionRu: "QA Automation Engineer ATS resume case study scoring 95%. Detailed transition from manual testing bullets to quantified automated test suites in Python, Playwright, and Allure.",
    metaDescriptionEn: "QA Automation Engineer ATS resume case study scoring 95%. Detailed transition from manual testing bullets to quantified automated test suites in Python, Playwright, and Allure.",
    beforeScore: 61,
    afterScore: 95,
    breakdown: {
      hardSkills: 53,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Overemphasis on manual testing ('created test cases in Jira', 'conducted manual smoke testing') without automation metrics.",
      "Zero stats on automated test coverage % or regression test execution time savings.",
      "Missing automation design patterns (Page Object Model, Pytest fixtures, API mocking)."
    ],
    flawsEn: [
      "Overemphasis on manual testing ('created test cases in Jira', 'conducted manual smoke testing') without automation metrics.",
      "Zero stats on automated test coverage % or regression test execution time savings.",
      "Missing automation design patterns (Page Object Model, Pytest fixtures, API mocking)."
    ],
    improvementsRu: [
      "Quantified impact: cut full regression cycle from 18 hours to 35 minutes (-97%), achieved 92% API coverage.",
      "Keyword alignment: Python, Pytest, Playwright, Allure, Docker, GitLab CI/CD, Postman, SQL.",
      "Showcased Page Object pattern, scalable fixtures, and parallel execution in Docker."
    ],
    improvementsEn: [
      "Quantified impact: cut full regression cycle from 18 hours to 35 minutes (-97%), achieved 92% API coverage.",
      "Keyword alignment: Python, Pytest, Playwright, Allure, Docker, GitLab CI/CD, Postman, SQL.",
      "Showcased Page Object pattern, scalable fixtures, and parallel execution in Docker."
    ],
    targetSkills: ["Python", "Playwright", "Pytest", "Allure Report", "API Testing", "Docker", "GitLab CI/CD", "PostgreSQL", "Page Object Model", "Load Testing (k6)"],
    sampleJobSnippetRu: "Requirements: 2.5+ years of test automation in Python. Strong Pytest and Playwright or Selenium. Automated API testing (Requests, REST). CI/CD integration (GitLab, GitHub Actions), Allure reports. Docker and SQL proficiency.",
    sampleJobSnippetEn: "Requirements: 2.5+ years of test automation in Python. Strong Pytest and Playwright or Selenium. Automated API testing (Requests, REST). CI/CD integration (GitLab, GitHub Actions), Allure reports. Docker and SQL proficiency.",
    beforeResumeTextRu: `Sergey Novikov — QA Tester
Email: sergey.qa@example.com | Remote

Work Experience:
IT Company (2022 — Present)
QA Engineer
— Performed manual testing of web app
— Created test cases and check lists
— Logged bugs in Jira
— Wrote some Python scripts

Service Plus (2021 — 2022)
Junior QA Tester
— Tested forms and buttons
— Checked mobile responsiveness
— Communicated with developers

Skills:
Jira, Confluence, Postman, Python, SQL, Manual Testing`,
    beforeResumeTextEn: `Sergey Novikov — QA Tester
Email: sergey.qa@example.com | Remote

Work Experience:
IT Company (2022 — Present)
QA Engineer
— Performed manual testing of web app
— Created test cases and check lists
— Logged bugs in Jira
— Wrote some Python scripts

Service Plus (2021 — 2022)
Junior QA Tester
— Tested forms and buttons
— Checked mobile responsiveness
— Communicated with developers

Skills:
Jira, Confluence, Postman, Python, SQL, Manual Testing`,
    afterResumeTextRu: `Sergey Novikov
Senior QA Automation Engineer (Python / Playwright / CI/CD)
Remote | +1 (415) 555-0122 | sergey.novikov.qa@example.com | github.com/sergeynovikov-qa

PROFESSIONAL SUMMARY
QA Automation Engineer with 4+ years designing robust end-to-end automation frameworks for distributed cloud systems. Expert in Python, Pytest, Playwright, and GitLab CI/CD orchestration. Proven track record of slashing full regression duration from 18 hours down to 35 minutes while maintaining 94% test coverage.

TECHNICAL SKILLS
— Automation: Python, Playwright, Pytest, Requests, Pydantic, Page Object Model
— Test Reporting: Allure Framework, Grafana, Slack/Telegram Webhooks
— CI/CD & Infra: Docker, GitLab CI, GitHub Actions, Linux Shell, Docker Compose
— Protocols & DBs: REST API, Swagger/OpenAPI, PostgreSQL, Postman, JSON Schema
— Performance: k6, Locust load generation

WORK EXPERIENCE

Spectr Fintech Ecosystem — Remote
Senior QA Automation Engineer | 2022 — Present
— Architected custom test automation framework on Python, Playwright, and Pytest from scratch using Page Object Model and parallel fixtures.
— Automated 450+ UI flows and 780+ REST API endpoints, expanding test coverage across core checkout journey from 28% to 94%.
— Containerized test suites in Docker within GitLab CI/CD pipeline, reducing full regression testing turnaround time from 18 hours to 35 minutes (-97%).
— Automated daily Allure visual reports with trace recordings and instant error notifications.

E-Commerce Solutions — Remote
Middle QA Engineer | 2021 — 2022
— Built comprehensive API test harness using Python Requests validating order lifecycle and payment settlement.
— Conducted k6 load test simulations to certify infrastructure stability under 5,000 peak concurrent checkout operations.

EDUCATION
— University of California, Berkeley, B.S. in Information Systems, 2021`,
    afterResumeTextEn: `Sergey Novikov
Senior QA Automation Engineer (Python / Playwright / CI/CD)
Remote | +1 (415) 555-0122 | sergey.novikov.qa@example.com | github.com/sergeynovikov-qa

PROFESSIONAL SUMMARY
QA Automation Engineer with 4+ years designing robust end-to-end automation frameworks for distributed cloud systems. Expert in Python, Pytest, Playwright, and GitLab CI/CD orchestration. Proven track record of slashing full regression duration from 18 hours down to 35 minutes while maintaining 94% test coverage.

TECHNICAL SKILLS
— Automation: Python, Playwright, Pytest, Requests, Pydantic, Page Object Model
— Test Reporting: Allure Framework, Grafana, Slack/Telegram Webhooks
— CI/CD & Infra: Docker, GitLab CI, GitHub Actions, Linux Shell, Docker Compose
— Protocols & DBs: REST API, Swagger/OpenAPI, PostgreSQL, Postman, JSON Schema
— Performance: k6, Locust load generation

WORK EXPERIENCE

Spectr Fintech Ecosystem — Remote
Senior QA Automation Engineer | 2022 — Present
— Architected custom test automation framework on Python, Playwright, and Pytest from scratch using Page Object Model and parallel fixtures.
— Automated 450+ UI flows and 780+ REST API endpoints, expanding test coverage across core checkout journey from 28% to 94%.
— Containerized test suites in Docker within GitLab CI/CD pipeline, reducing full regression testing turnaround time from 18 hours to 35 minutes (-97%).
— Automated daily Allure visual reports with trace recordings and instant error notifications.

E-Commerce Solutions — Remote
Middle QA Engineer | 2021 — 2022
— Built comprehensive API test harness using Python Requests validating order lifecycle and payment settlement.
— Conducted k6 load test simulations to certify infrastructure stability under 5,000 peak concurrent checkout operations.

EDUCATION
— University of California, Berkeley, B.S. in Information Systems, 2021`
  },
  {
    slug: "product-manager",
    category: "management_hr_logistics",
    roleRu: "Senior Product Manager (B2B SaaS, Unit Economics, AI)",
    roleEn: "Senior Product Manager (B2B SaaS, Unit Economics, AI)",
    level: "Senior / Lead",
    salaryRangeRu: "$5,000 — $9,000 / month",
    salaryRangeEn: "$5,000 — $9,000 / month",
    demandBadge: "🚀 Rising demand for product managers who quantify P&L and metrics",
    metaDescriptionRu: "Product Manager ATS resume case study scoring 96%. Learn how to highlight ARR revenue growth, retention, LTV/CAC, and unit economics for top tech companies.",
    metaDescriptionEn: "Product Manager ATS resume case study scoring 96%. Learn how to highlight ARR revenue growth, retention, LTV/CAC, and unit economics for top tech companies.",
    beforeScore: 59,
    afterScore: 96,
    breakdown: {
      hardSkills: 54,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Process focus instead of business outcomes ('conducted sprint rituals', 'talked to stakeholders', 'wrote product specs').",
      "Zero financial or unit economics metrics (ARR, MRR, ARPU, LTV, CAC, Retention).",
      "Missing modern product analytics tooling (Amplitude, SQL, Mixpanel, statistical A/B experimentation)."
    ],
    flawsEn: [
      "Process focus instead of business outcomes ('conducted sprint rituals', 'talked to stakeholders', 'wrote product specs').",
      "Zero financial or unit economics metrics (ARR, MRR, ARPU, LTV, CAC, Retention).",
      "Missing modern product analytics tooling (Amplitude, SQL, Mixpanel, statistical A/B experimentation)."
    ],
    improvementsRu: [
      "Quantified P&L metrics: grew ARR by $1.2M, boosted onboarding activation from 14% to 29%, reduced churn by 3.2%.",
      "Full stack of PM methodologies: CustDev, Amplitude, SQL, statistical A/B testing (p < 0.05), JTBD, OKRs.",
      "Strict single-column Harvard formatting highlighting strategic leadership."
    ],
    improvementsEn: [
      "Quantified P&L metrics: grew ARR by $1.2M, boosted onboarding activation from 14% to 29%, reduced churn by 3.2%.",
      "Full stack of PM methodologies: CustDev, Amplitude, SQL, statistical A/B testing (p < 0.05), JTBD, OKRs.",
      "Strict single-column Harvard formatting highlighting strategic leadership."
    ],
    targetSkills: ["Unit Economics (LTV, CAC)", "Product Analytics (Amplitude, Mixpanel)", "SQL", "A/B Testing", "CustDev", "JTBD", "Product Strategy", "B2B SaaS", "Roadmapping", "OKR"],
    sampleJobSnippetRu: "Requirements: 4+ years of product management experience in B2B or B2C SaaS. Strong grasp of unit economics and analytical tools (Amplitude, SQL). Proven A/B hypothesis validation and CustDev. Strategic roadmapping and cross-functional team leadership (10+ members).",
    sampleJobSnippetEn: "Requirements: 4+ years of product management experience in B2B or B2C SaaS. Strong grasp of unit economics and analytical tools (Amplitude, SQL). Proven A/B hypothesis validation and CustDev. Strategic roadmapping and cross-functional team leadership (10+ members).",
    beforeResumeTextRu: `Maxim Grigoryev — Product Manager
Email: maxim.pm@example.com | Remote

Summary:
Experienced product manager who enjoys building user-friendly products and collaborating with agile engineering teams.

Work:
IT Platform (2022 — Present)
Product Manager
— Managed product backlog in Jira
— Conducted standups, sprint planning, and retrospectives
— Gathered requirements from management
— Wrote feature specs for designers and devs

Digital Agency (2020 — 2022)
Project / Product Manager
— Managed client projects and budgets
— Monitored team deadlines
— Launched web and mobile apps

Skills:
Jira, Confluence, Project Management, Agile, Communication`,
    beforeResumeTextEn: `Maxim Grigoryev — Product Manager
Email: maxim.pm@example.com | Remote

Summary:
Experienced product manager who enjoys building user-friendly products and collaborating with agile engineering teams.

Work:
IT Platform (2022 — Present)
Product Manager
— Managed product backlog in Jira
— Conducted standups, sprint planning, and retrospectives
— Gathered requirements from management
— Wrote feature specs for designers and devs

Digital Agency (2020 — 2022)
Project / Product Manager
— Managed client projects and budgets
— Monitored team deadlines
— Launched web and mobile apps

Skills:
Jira, Confluence, Project Management, Agile, Communication`,
    afterResumeTextRu: `Maxim Grigoryev
Senior Product Manager (B2B SaaS / Growth / Unit Economics)
Remote | +1 (415) 555-0133 | maxim.grigoryev.pm@example.com | linkedin.com/in/maxim-grigoryev

PROFESSIONAL SUMMARY
Senior Product Manager with 5+ years driving B2B SaaS growth, unit economics optimization, and data-informed roadmap execution. Proven ability to scale ARR from $1.2M to $3.1M, double onboarding activation, and maintain LTV/CAC ratio above 3.8x. Skilled in Amplitude, SQL, statistical experimentation, and leading 12+ person engineering squads.

CORE SKILLS & METHODOLOGIES
— Analytics: SQL (ClickHouse, Postgres), Amplitude, Mixpanel, Tableau, Statistical A/B Testing
— Product Discovery: Customer Development (120+ user interviews), JTBD, CJM, User Journey Mapping
— Monetization & Business: Unit Economics (LTV, CAC, Payback, Churn), P&L Modeling, Pricing Tier Strategy
— Execution & Leadership: Cross-functional leadership (12 engineers/designers), OKRs, Agile/Scrum

WORK EXPERIENCE

DataSphere Cloud Platform — Remote
Senior Product Manager | 2022 — Present
— Led cross-functional squad of 12 (engineers, designer, data scientist) driving ARR growth from $1.2M to $3.1M (+158%) through Enterprise tier launch.
— Redesigned core user activation journey, increasing trial-to-paid conversion from 8.4% to 17.1% via guided self-serve setup.
— Conducted 65+ customer interviews uncovering enterprise compliance needs; delivered SSO/SAML integrations closing 14 Fortune-500 equivalent accounts.
— Built executive KPI tracking dashboards in Amplitude and Tableau with custom SQL queries, shortening analytical decision cycles from 14 days to 48 hours.

OmniChat SaaS — Remote
Product Manager (Growth) | 2020 — 2022
— Executed 32 hypothesis-driven A/B experiments across user retention loops, reducing monthly churn from 5.8% to 2.6%.
— Lowered Customer Acquisition Cost (CAC) by 28% via in-product viral loop mechanics and self-service expansion triggers.

EDUCATION & CREDENTIALS
— Higher School of Economics (HSE), B.S. in Business Informatics, 2020
— GoPractice Data-Driven Product Management Simulator Certification`,
    afterResumeTextEn: `Maxim Grigoryev
Senior Product Manager (B2B SaaS / Growth / Unit Economics)
Remote | +1 (415) 555-0133 | maxim.grigoryev.pm@example.com | linkedin.com/in/maxim-grigoryev

PROFESSIONAL SUMMARY
Senior Product Manager with 5+ years driving B2B SaaS growth, unit economics optimization, and data-informed roadmap execution. Proven ability to scale ARR from $1.2M to $3.1M, double onboarding activation, and maintain LTV/CAC ratio above 3.8x. Skilled in Amplitude, SQL, statistical experimentation, and leading 12+ person engineering squads.

CORE SKILLS & METHODOLOGIES
— Analytics: SQL (ClickHouse, Postgres), Amplitude, Mixpanel, Tableau, Statistical A/B Testing
— Product Discovery: Customer Development (120+ user interviews), JTBD, CJM, User Journey Mapping
— Monetization & Business: Unit Economics (LTV, CAC, Payback, Churn), P&L Modeling, Pricing Tier Strategy
— Execution & Leadership: Cross-functional leadership (12 engineers/designers), OKRs, Agile/Scrum

WORK EXPERIENCE

DataSphere Cloud Platform — Remote
Senior Product Manager | 2022 — Present
— Led cross-functional squad of 12 (engineers, designer, data scientist) driving ARR growth from $1.2M to $3.1M (+158%) through Enterprise tier launch.
— Redesigned core user activation journey, increasing trial-to-paid conversion from 8.4% to 17.1% via guided self-serve setup.
— Conducted 65+ customer interviews uncovering enterprise compliance needs; delivered SSO/SAML integrations closing 14 Fortune-500 equivalent accounts.
— Built executive KPI tracking dashboards in Amplitude and Tableau with custom SQL queries, shortening analytical decision cycles from 14 days to 48 hours.

OmniChat SaaS — Remote
Product Manager (Growth) | 2020 — 2022
— Executed 32 hypothesis-driven A/B experiments across user retention loops, reducing monthly churn from 5.8% to 2.6%.
— Lowered Customer Acquisition Cost (CAC) by 28% via in-product viral loop mechanics and self-service expansion triggers.

EDUCATION & CREDENTIALS
— University of Michigan (Ross), B.S. in Business Informatics, 2020
— Reforge Data-Driven Product Management Certification`
  },
  {
    slug: "data-scientist",
    category: "it",
    roleRu: "Data Scientist / ML Engineer (PyTorch, LLM, MLOps, SQL)",
    roleEn: "Data Scientist / ML Engineer (PyTorch, LLM, MLOps, SQL)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$4,500 — $8,000 / month",
    salaryRangeEn: "$4,500 — $8,000 / month",
    demandBadge: "🤖 Demand for LLM / RAG engineers grew 210% in 2026",
    metaDescriptionRu: "Data Scientist and ML Engineer ATS resume sample scoring 95%. Master PyTorch, LLM fine-tuning, RAG pipelines, MLOps, and quantitative business impact.",
    metaDescriptionEn: "Data Scientist and ML Engineer ATS resume sample scoring 95%. Master PyTorch, LLM fine-tuning, RAG pipelines, MLOps, and quantitative business impact.",
    beforeScore: 60,
    afterScore: 95,
    breakdown: {
      hardSkills: 53,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Academic descriptions ('studied datasets', 'trained neural network models') with zero MLOps production integration.",
      "No measurable model benchmark metrics (AUC-ROC, F1-score, NDCG, inference latency).",
      "Missing modern LLM, RAG, vector databases (Qdrant, pgvector), and model deployment pipelines."
    ],
    flawsEn: [
      "Academic descriptions ('studied datasets', 'trained neural network models') with zero MLOps production integration.",
      "No measurable model benchmark metrics (AUC-ROC, F1-score, NDCG, inference latency).",
      "Missing modern LLM, RAG, vector databases (Qdrant, pgvector), and model deployment pipelines."
    ],
    improvementsRu: [
      "Measurable achievements: boosted recommendation CTR by +16%, slashed inference compute cost by 45% via INT8 quantization.",
      "Modern 2026 stack: PyTorch, Hugging Face, RAG pipelines, Qdrant, Triton, MLflow, Docker, SQL.",
      "Clean ATS layout highlighting end-to-end production ML lifecycles."
    ],
    improvementsEn: [
      "Measurable achievements: boosted recommendation CTR by +16%, slashed inference compute cost by 45% via INT8 quantization.",
      "Modern 2026 stack: PyTorch, Hugging Face, RAG pipelines, Qdrant, Triton, MLflow, Docker, SQL.",
      "Clean ATS layout highlighting end-to-end production ML lifecycles."
    ],
    targetSkills: ["Python", "PyTorch", "LLM / RAG", "MLOps (MLflow, Kubeflow)", "Vector DB (Qdrant / Milvus)", "PostgreSQL / SQL", "Docker", "Triton Inference Server", "Pandas / NumPy", "FastAPI"],
    sampleJobSnippetRu: "Requirements: 3+ years in Data Science / ML. Strong Python, PyTorch, Scikit-Learn, and SQL. Hands-on experience deploying LLM/RAG solutions or recommendation systems into production. MLOps tools (MLflow, Docker). Model optimization and inference latency tuning.",
    sampleJobSnippetEn: "Requirements: 3+ years in Data Science / ML. Strong Python, PyTorch, Scikit-Learn, and SQL. Hands-on experience deploying LLM/RAG solutions or recommendation systems into production. MLOps tools (MLflow, Docker). Model optimization and inference latency tuning.",
    beforeResumeTextRu: `Dmitry Sokolov — Data Scientist
Email: dmitry.ds@example.com | Remote

Work:
Analytics Co (2022 — Present)
Data Scientist
— Analyzed datasets with Pandas and NumPy
— Trained classification and regression models
— Plotted charts in Matplotlib
— Wrote Python scripts

AI Startup (2021 — 2022)
Junior ML Engineer
— Cleaned text data
— Ran open-source Hugging Face models
— Tested data hypotheses

Skills:
Python, Scikit-learn, Pandas, Machine Learning, SQL`,
    beforeResumeTextEn: `Dmitry Sokolov — Data Scientist
Email: dmitry.ds@example.com | Remote

Work:
Analytics Co (2022 — Present)
Data Scientist
— Analyzed datasets with Pandas and NumPy
— Trained classification and regression models
— Plotted charts in Matplotlib
— Wrote Python scripts

AI Startup (2021 — 2022)
Junior ML Engineer
— Cleaned text data
— Ran open-source Hugging Face models
— Tested data hypotheses

Skills:
Python, Scikit-learn, Pandas, Machine Learning, SQL`,
    afterResumeTextRu: `Dmitry Sokolov
Senior Data Scientist / ML Engineer (PyTorch / LLM & RAG / MLOps)
Remote | +1 (415) 555-0144 | dmitry.sokolov.ml@example.com | github.com/dmitry-sokolov-ml

PROFESSIONAL SUMMARY
Machine Learning Engineer with 4+ years architecting and scaling production LLM, RAG, and deep learning systems. Proficient in PyTorch, vector databases (Qdrant, pgvector), MLOps pipelines (MLflow, Triton), and high-throughput inference optimization. Deployed recommendation engines generating $1.1M in incremental revenue.

TECHNICAL SKILLS
— Machine Learning & NLP: PyTorch, Hugging Face, LLM Fine-Tuning (LoRA/QLoRA), RAG pipelines, Scikit-learn
— Vector Search & DBs: Qdrant, pgvector, PostgreSQL, ClickHouse, Apache Spark, Advanced SQL
— MLOps & Production: MLflow, Docker, Kubernetes, Triton Inference Server, ONNX Runtime, FastAPI
— Python Stack: NumPy, Pandas, Polars, SciPy, Matplotlib

WORK EXPERIENCE

Fintech AI Solutions — Remote
Senior Machine Learning Engineer | 2022 — Present
— Built enterprise-grade RAG pipeline using open-source LLMs and Qdrant vector database, resolving 73% of customer inquiries with 94.2% factual precision.
— Architected multi-stage PyTorch recommendation model with graph embeddings, elevating user CTR by 18.5% and conversion by 2.4%.
— Quantized inference models to INT8 using ONNX Runtime on Triton Server, cutting GPU cloud costs by 52% and latency from 180ms to 38ms (P95).
— Automated end-to-end MLOps pipeline via MLflow and Docker, reducing model retraining release lifecycle from 3 weeks to 4 hours.

AI Research Lab — Remote
Middle ML Engineer | 2021 — 2022
— Trained credit risk classification pipeline (Gradient Boosting) over 2.4M records, raising ROC-AUC from 0.74 to 0.83.
— Streamlined feature engineering workflows in ClickHouse and PySpark for 100M+ event streams.

EDUCATION
— Columbia University, M.S. in Applied Mathematics & Computer Science, 2021`,
    afterResumeTextEn: `Dmitry Sokolov
Senior Data Scientist / ML Engineer (PyTorch / LLM & RAG / MLOps)
Remote | +1 (415) 555-0144 | dmitry.sokolov.ml@example.com | github.com/dmitry-sokolov-ml

PROFESSIONAL SUMMARY
Machine Learning Engineer with 4+ years architecting and scaling production LLM, RAG, and deep learning systems. Proficient in PyTorch, vector databases (Qdrant, pgvector), MLOps pipelines (MLflow, Triton), and high-throughput inference optimization. Deployed recommendation engines generating $1.1M in incremental revenue.

TECHNICAL SKILLS
— Machine Learning & NLP: PyTorch, Hugging Face, LLM Fine-Tuning (LoRA/QLoRA), RAG pipelines, Scikit-learn
— Vector Search & DBs: Qdrant, pgvector, PostgreSQL, ClickHouse, Apache Spark, Advanced SQL
— MLOps & Production: MLflow, Docker, Kubernetes, Triton Inference Server, ONNX Runtime, FastAPI
— Python Stack: NumPy, Pandas, Polars, SciPy, Matplotlib

WORK EXPERIENCE

Fintech AI Solutions — Remote
Senior Machine Learning Engineer | 2022 — Present
— Built enterprise-grade RAG pipeline using open-source LLMs and Qdrant vector database, resolving 73% of customer inquiries with 94.2% factual precision.
— Architected multi-stage PyTorch recommendation model with graph embeddings, elevating user CTR by 18.5% and conversion by 2.4%.
— Quantized inference models to INT8 using ONNX Runtime on Triton Server, cutting GPU cloud costs by 52% and latency from 180ms to 38ms (P95).
— Automated end-to-end MLOps pipeline via MLflow and Docker, reducing model retraining release lifecycle from 3 weeks to 4 hours.

AI Research Lab — Remote
Middle ML Engineer | 2021 — 2022
— Trained credit risk classification pipeline (Gradient Boosting) over 2.4M records, raising ROC-AUC from 0.74 to 0.83.
— Streamlined feature engineering workflows in ClickHouse and PySpark for 100M+ event streams.

EDUCATION
— Columbia University, M.S. in Applied Mathematics & Computer Science, 2021`
  },
  {
    slug: "devops-sre",
    category: "it",
    roleRu: "Senior DevOps / SRE Engineer (Kubernetes, Terraform, CI/CD)",
    roleEn: "Senior DevOps / SRE Engineer (Kubernetes, Terraform, CI/CD)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$5,000 — $8,500 / month",
    salaryRangeEn: "$5,000 — $8,500 / month",
    demandBadge: "🛡️ Top salary band and a shortage of qualified SREs",
    metaDescriptionRu: "DevOps and SRE Engineer ATS resume case study scoring 96%. Master Kubernetes clusters, Terraform IaC, Prometheus observability, and 99.99% SLA.",
    metaDescriptionEn: "DevOps and SRE Engineer ATS resume case study scoring 96%. Master Kubernetes clusters, Terraform IaC, Prometheus observability, and 99.99% SLA.",
    beforeScore: 61,
    afterScore: 96,
    breakdown: {
      hardSkills: 54,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Outdated sysadmin tone ('installed server software', 'configured Nginx') instead of Infrastructure as Code (IaC).",
      "No measurable uptime figures (SLA/SLO 99.99%), MTTR reduction, or FinOps cloud cost savings.",
      "Missing modern GitOps (ArgoCD), Terraform modules, Helm, and distributed tracing keywords."
    ],
    flawsEn: [
      "Outdated sysadmin tone ('installed server software', 'configured Nginx') instead of Infrastructure as Code (IaC).",
      "No measurable uptime figures (SLA/SLO 99.99%), MTTR reduction, or FinOps cloud cost savings.",
      "Missing modern GitOps (ArgoCD), Terraform modules, Helm, and distributed tracing keywords."
    ],
    improvementsRu: [
      "Quantified reliability impact: upheld 99.99% SLA, slashed MTTR from 50 to 8 minutes, cut cloud costs by 35%.",
      "Full stack coverage: Kubernetes, Helm, Terraform, Ansible, ArgoCD, Prometheus, VictoriaMetrics, GitLab CI.",
      "Clean single-column Harvard ATS template parsing without data loss."
    ],
    improvementsEn: [
      "Quantified reliability impact: upheld 99.99% SLA, slashed MTTR from 50 to 8 minutes, cut cloud costs by 35%.",
      "Full stack coverage: Kubernetes, Helm, Terraform, Ansible, ArgoCD, Prometheus, VictoriaMetrics, GitLab CI.",
      "Clean single-column Harvard ATS template parsing without data loss."
    ],
    targetSkills: ["Kubernetes (k8s)", "Terraform", "Docker", "GitLab CI / GitHub Actions", "ArgoCD (GitOps)", "Prometheus / Grafana", "Linux / Bash", "Ansible", "AWS / GCP", "SRE (SLO/SLA)"],
    sampleJobSnippetRu: "Requirements: 3+ years in DevOps / SRE. Deep Kubernetes expertise (cluster operations, Helm, ingress, CNI). Terraform IaC automation. Enterprise CI/CD with GitLab CI and ArgoCD GitOps. Observability (Prometheus, Grafana, Alertmanager). 99.95%+ SLA track record.",
    sampleJobSnippetEn: "Requirements: 3+ years in DevOps / SRE. Deep Kubernetes expertise (cluster operations, Helm, ingress, CNI). Terraform IaC automation. Enterprise CI/CD with GitLab CI and ArgoCD GitOps. Observability (Prometheus, Grafana, Alertmanager). 99.95%+ SLA track record.",
    beforeResumeTextRu: `Pavel Kuznetsov — DevOps / Sysadmin
Email: pavel.devops@example.com | Remote

Work:
Cloud Solutions (2022 — Present)
DevOps Engineer
— Configured Linux servers
— Deployed Docker containers
— Wrote Bash automation scripts
— Monitored server uptime

Hosting Provider (2020 — 2022)
System Administrator
— Installed OS and Nginx web servers
— Configured database backups
— Responded to server downtime

Skills:
Linux, Docker, Bash, Nginx, Git, Administration`,
    beforeResumeTextEn: `Pavel Kuznetsov — DevOps / Sysadmin
Email: pavel.devops@example.com | Remote

Work:
Cloud Solutions (2022 — Present)
DevOps Engineer
— Configured Linux servers
— Deployed Docker containers
— Wrote Bash automation scripts
— Monitored server uptime

Hosting Provider (2020 — 2022)
System Administrator
— Installed OS and Nginx web servers
— Configured database backups
— Responded to server downtime

Skills:
Linux, Docker, Bash, Nginx, Git, Administration`,
    afterResumeTextRu: `Pavel Kuznetsov
Senior DevOps / SRE Engineer (Kubernetes / Terraform / GitOps)
Remote | +1 (415) 555-0155 | pavel.kuznetsov.devops@example.com | github.com/pavelkuznetsov-devops

PROFESSIONAL SUMMARY
DevOps / Site Reliability Engineer with 5+ years building highly available multi-cloud architectures, automated GitOps delivery pipelines, and robust observability stacks. Expertise in Kubernetes, Terraform IaC, ArgoCD, and FinOps cloud cost optimization. Upheld 99.99% SLA across high-traffic payment architectures.

TECHNICAL SKILLS
— Orchestration: Kubernetes (EKS, Bare-Metal), Helm 3, Docker, Istio Service Mesh
— Infrastructure as Code: Terraform, Terragrunt, Ansible, CloudFormation
— CI/CD & GitOps: ArgoCD, GitLab CI/CD, GitHub Actions
— Observability: Prometheus, VictoriaMetrics, Grafana, Alertmanager, ELK / OpenSearch, OpenTelemetry
— Clouds & OS: AWS (EKS, RDS, S3), GCP, Linux (Ubuntu, RHEL), Bash, Python

WORK EXPERIENCE

GlobalPay Fintech — Remote
Senior SRE / DevOps Engineer | 2022 — Present
— Architected multi-region Kubernetes cluster via Terraform across 60+ nodes sustaining 40,000 RPS with 99.99% availability SLA.
— Implemented enterprise GitOps workflows via ArgoCD across 45 microservices, cutting deployment turnaround from 120 minutes to 6 minutes with auto-rollback.
— Spearheaded FinOps cloud optimization audit on AWS, slashing monthly infrastructure bills by $18,000 (-34%) via spot instances and autoscaling policies.
— Built unified observability platform (VictoriaMetrics, Grafana, OpenTelemetry), reducing Mean Time To Resolution (MTTR) from 48 minutes to 7 minutes.

DataSystems Integrator — Remote
Middle DevOps Engineer | 2020 — 2022
— Automated on-demand ephemeral staging environments via GitLab CI and Ansible, boosting developer delivery velocity by 40%.
— Implemented disaster recovery automation for PostgreSQL and Kafka ensuring RTO < 15m and RPO < 1m.

EDUCATION & CERTIFICATIONS
— MEPhI National Research Nuclear University, B.S. in Information Security, 2020
— Certified Kubernetes Administrator (CKA)
— HashiCorp Certified: Terraform Associate`,
    afterResumeTextEn: `Pavel Kuznetsov
Senior DevOps / SRE Engineer (Kubernetes / Terraform / GitOps)
Remote | +1 (415) 555-0155 | pavel.kuznetsov.devops@example.com | github.com/pavelkuznetsov-devops

PROFESSIONAL SUMMARY
DevOps / Site Reliability Engineer with 5+ years building highly available multi-cloud architectures, automated GitOps delivery pipelines, and robust observability stacks. Expertise in Kubernetes, Terraform IaC, ArgoCD, and FinOps cloud cost optimization. Upheld 99.99% SLA across high-traffic payment architectures.

TECHNICAL SKILLS
— Orchestration: Kubernetes (EKS, Bare-Metal), Helm 3, Docker, Istio Service Mesh
— Infrastructure as Code: Terraform, Terragrunt, Ansible, CloudFormation
— CI/CD & GitOps: ArgoCD, GitLab CI/CD, GitHub Actions
— Observability: Prometheus, VictoriaMetrics, Grafana, Alertmanager, ELK / OpenSearch, OpenTelemetry
— Clouds & OS: AWS (EKS, RDS, S3), GCP, Linux (Ubuntu, RHEL), Bash, Python

WORK EXPERIENCE

GlobalPay Fintech — Remote
Senior SRE / DevOps Engineer | 2022 — Present
— Architected multi-region Kubernetes cluster via Terraform across 60+ nodes sustaining 40,000 RPS with 99.99% availability SLA.
— Implemented enterprise GitOps workflows via ArgoCD across 45 microservices, cutting deployment turnaround from 120 minutes to 6 minutes with auto-rollback.
— Spearheaded FinOps cloud optimization audit on AWS, slashing monthly infrastructure bills by $18,000 (-34%) via spot instances and autoscaling policies.
— Built unified observability platform (VictoriaMetrics, Grafana, OpenTelemetry), reducing Mean Time To Resolution (MTTR) from 48 minutes to 7 minutes.

DataSystems Integrator — Remote
Middle DevOps Engineer | 2020 — 2022
— Automated on-demand ephemeral staging environments via GitLab CI and Ansible, boosting developer delivery velocity by 40%.
— Implemented disaster recovery automation for PostgreSQL and Kafka ensuring RTO < 15m and RPO < 1m.

EDUCATION & CERTIFICATIONS
— University of Texas at Austin, B.S. in Information Security, 2020
— Certified Kubernetes Administrator (CKA)
— HashiCorp Certified: Terraform Associate`
  },
  {
    slug: "system-analyst",
    category: "it",
    roleRu: "Lead / Senior System Analyst (REST API, SQL, UML, Kafka)",
    roleEn: "Lead / Senior System Analyst (REST API, SQL, UML, Kafka)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$3,800 — $6,500 / month",
    salaryRangeEn: "$3,800 — $6,500 / month",
    demandBadge: "📋 The key link in enterprise and fintech projects",
    metaDescriptionRu: "System Analyst ATS resume case study scoring 94%. Learn how to detail OpenAPI/Swagger specs, SQL schema architecture, and Kafka integration contracts.",
    metaDescriptionEn: "System Analyst ATS resume case study scoring 94%. Learn how to detail OpenAPI/Swagger specs, SQL schema architecture, and Kafka integration contracts.",
    beforeScore: 59,
    afterScore: 94,
    breakdown: {
      hardSkills: 52,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Generic duty descriptions ('gathered requirements', 'wrote documentation') without concrete technical specs (Swagger, ERD, JSON Schema).",
      "Missing integration architecture specifics (sync REST/gRPC vs async Kafka/RabbitMQ event streams).",
      "Multi-column Canva formatting failing ATS keyword extraction."
    ],
    flawsEn: [
      "Generic duty descriptions ('gathered requirements', 'wrote documentation') without concrete technical specs (Swagger, ERD, JSON Schema).",
      "Missing integration architecture specifics (sync REST/gRPC vs async Kafka/RabbitMQ event streams).",
      "Multi-column Canva formatting failing ATS keyword extraction."
    ],
    improvementsRu: [
      "Concrete technical deliverables: OpenAPI 3.0, Kafka topic specs, ER-diagrams, PlantUML sequence flows.",
      "Quantified outcomes: accelerated team development velocity by 30% via zero-ambiguity specs, integrated with 18 partner banks.",
      "Single-column Harvard layout parsing cleanly."
    ],
    improvementsEn: [
      "Concrete technical deliverables: OpenAPI 3.0, Kafka topic specs, ER-diagrams, PlantUML sequence flows.",
      "Quantified outcomes: accelerated team development velocity by 30% via zero-ambiguity specs, integrated with 18 partner banks.",
      "Single-column Harvard layout parsing cleanly."
    ],
    targetSkills: ["System Analysis", "REST API (OpenAPI / Swagger)", "SQL (PostgreSQL)", "UML / BPMN", "Apache Kafka (AsyncAPI)", "Postman", "PlantUML / Draw.io", "Microservices Architecture", "Confluence / Jira", "JSON Schema / XML"],
    sampleJobSnippetRu: "Requirements: 3+ years as a System Analyst. Strong integration background (REST API, Kafka, gRPC). Designing OpenAPI/Swagger specifications. Strong SQL proficiency (complex queries and relational data schemas). UML diagramming (Sequence, Activity).",
    sampleJobSnippetEn: "Requirements: 3+ years as a System Analyst. Strong integration background (REST API, Kafka, gRPC). Designing OpenAPI/Swagger specifications. Strong SQL proficiency (complex queries and relational data schemas). UML diagramming (Sequence, Activity).",
    beforeResumeTextRu: `Elena Morozova — System Analyst
Email: elena.sa@example.com | Remote

Work:
Banking Technologies (2022 — Present)
System Analyst
— Gathered requirements from business
— Wrote technical specifications for developers
— Communicated with QA team
— Aligned architecture solutions

IT Integrations (2020 — 2022)
Junior Analyst
— Documented business processes in BPMN
— Tested API requests in Postman
— Maintained Confluence documentation

Skills:
Jira, Confluence, BPMN, UML, SQL, Requirements Gathering`,
    beforeResumeTextEn: `Elena Morozova — System Analyst
Email: elena.sa@example.com | Remote

Work:
Banking Technologies (2022 — Present)
System Analyst
— Gathered requirements from business
— Wrote technical specifications for developers
— Communicated with QA team
— Aligned architecture solutions

IT Integrations (2020 — 2022)
Junior Analyst
— Documented business processes in BPMN
— Tested API requests in Postman
— Maintained Confluence documentation

Skills:
Jira, Confluence, BPMN, UML, SQL, Requirements Gathering`,
    afterResumeTextRu: `Elena Morozova
Senior System Analyst (REST API / Kafka / SQL / Enterprise)
Remote | +1 (415) 555-0166 | elena.morozova.analyst@example.com | linkedin.com/in/elena-morozova-sa

PROFESSIONAL SUMMARY
Senior System Analyst with 5+ years architecting enterprise integration specifications, microservices data models, and high-volume fintech transaction flows. Expert in OpenAPI 3.0 contracts, Apache Kafka event streams, relational SQL schema design, and PlantUML sequencing.

TECHNICAL SKILLS
— API & Protocols: OpenAPI 3.0 / Swagger, AsyncAPI (Kafka), gRPC Protobuf, REST, JSON Schema
— Modeling: UML (Sequence, Activity, State), BPMN 2.0, PlantUML, Enterprise Architect
— Databases: PostgreSQL, Oracle, Advanced SQL (analytical windows, joins, indexing)
— Tools: Postman, SoapUI, DBeaver, Jira, Confluence, Git

WORK EXPERIENCE

Vector Fintech Banking — Remote
Lead System Analyst | 2022 — Present
— Designed open banking API architecture complying with OpenAPI 3.0, onboarding 18 financial partners processing $50M+ monthly transactions.
— Authored AsyncAPI specs and event-driven data schemas for Apache Kafka messaging, reducing end-to-end transaction latency from 4.5s to 300ms.
— Architected normalized relational database schema (35 entities) in PostgreSQL ensuring complete referential integrity.
— Created comprehensive PlantUML sequence diagrams and data mapping sheets, decreasing engineering back-and-forth rework by 32%.

Omega Consulting Integrator — Remote
Middle System Analyst | 2020 — 2022
— Documented 40+ end-to-end loan approval flows in BPMN 2.0, slashing customer underwriting turnaround from 24 hours to 15 minutes.
— Developed Postman test collections with JSON Schema assertions verifying 150+ edge cases.

EDUCATION
— Columbia University, B.S. in Business Analytics, 2020`,
    afterResumeTextEn: `Elena Morozova
Senior System Analyst (REST API / Kafka / SQL / Enterprise)
Remote | +1 (415) 555-0166 | elena.morozova.analyst@example.com | linkedin.com/in/elena-morozova-sa

PROFESSIONAL SUMMARY
Senior System Analyst with 5+ years architecting enterprise integration specifications, microservices data models, and high-volume fintech transaction flows. Expert in OpenAPI 3.0 contracts, Apache Kafka event streams, relational SQL schema design, and PlantUML sequencing.

TECHNICAL SKILLS
— API & Protocols: OpenAPI 3.0 / Swagger, AsyncAPI (Kafka), gRPC Protobuf, REST, JSON Schema
— Modeling: UML (Sequence, Activity, State), BPMN 2.0, PlantUML, Enterprise Architect
— Databases: PostgreSQL, Oracle, Advanced SQL (analytical windows, joins, indexing)
— Tools: Postman, SoapUI, DBeaver, Jira, Confluence, Git

WORK EXPERIENCE

Vector Fintech Banking — Remote
Lead System Analyst | 2022 — Present
— Designed open banking API architecture complying with OpenAPI 3.0, onboarding 18 financial partners processing $50M+ monthly transactions.
— Authored AsyncAPI specs and event-driven data schemas for Apache Kafka messaging, reducing end-to-end transaction latency from 4.5s to 300ms.
— Architected normalized relational database schema (35 entities) in PostgreSQL ensuring complete referential integrity.
— Created comprehensive PlantUML sequence diagrams and data mapping sheets, decreasing engineering back-and-forth rework by 32%.

Omega Consulting Integrator — Remote
Middle System Analyst | 2020 — 2022
— Documented 40+ end-to-end loan approval flows in BPMN 2.0, slashing customer underwriting turnaround from 24 hours to 15 minutes.
— Developed Postman test collections with JSON Schema assertions verifying 150+ edge cases.

EDUCATION
— Columbia University, B.S. in Business Analytics, 2020`
  },
  {
    slug: "ux-ui-designer",
    category: "marketing",
    roleRu: "Senior UX/UI Product Designer (Figma, Design Systems, Research)",
    roleEn: "Senior UX/UI Product Designer (Figma, Design Systems, Research)",
    level: "Middle+ / Senior",
    salaryRangeRu: "$3,500 — $6,200 / month",
    salaryRangeEn: "$3,500 — $6,200 / month",
    demandBadge: "🎨 Focus on conversion-driven interfaces and design systems",
    metaDescriptionRu: "UX/UI Product Designer ATS resume example scoring 95%. How product designers can pass ATS bots with quantifiable usability metrics, Figma, and design systems.",
    metaDescriptionEn: "UX/UI Product Designer ATS resume example scoring 95%. How product designers can pass ATS bots with quantifiable usability metrics, Figma, and design systems.",
    beforeScore: 57,
    afterScore: 95,
    breakdown: {
      hardSkills: 53,
      quantMetrics: 14,
      softSkills: 14,
      atsLayout: 14,
    },
    flawsRu: [
      "Resume presented solely as a Behance link without searchable text describing project scope or business metrics.",
      "Zero mention of quantitative usability metrics (SUS score, Task Completion Rate, Time on Task).",
      "Exported visual PDF from Figma/Illustrator that ATS OCR engines fail to parse."
    ],
    flawsEn: [
      "Resume presented solely as a Behance link without searchable text describing project scope or business metrics.",
      "Zero mention of quantitative usability metrics (SUS score, Task Completion Rate, Time on Task).",
      "Exported visual PDF from Figma/Illustrator that ATS OCR engines fail to parse."
    ],
    improvementsRu: [
      "Quantified business results: +24% checkout conversion, 40% reduction in onboarding time, 250+ tokens design system scale.",
      "Full coverage of product design methods: Figma, Design Tokens, Auto Layout, User Testing, Prototyping, A/B Experimentation.",
      "Standard ATS Harvard single-column layout parsing smoothly into all corporate portals."
    ],
    improvementsEn: [
      "Quantified business results: +24% checkout conversion, 40% reduction in onboarding time, 250+ tokens design system scale.",
      "Full coverage of product design methods: Figma, Design Tokens, Auto Layout, User Testing, Prototyping, A/B Experimentation.",
      "Standard ATS Harvard single-column layout parsing smoothly into all corporate portals."
    ],
    targetSkills: ["Figma (Variables, Auto Layout)", "Design Systems (Tokens)", "User Research (CustDev)", "Usability Testing (SUS)", "Interactive Prototyping", "CJM & Wireframing", "A/B Testing", "Mobile Design (iOS / Android)", "Web Accessibility (WCAG)", "Design Hand-off"],
    sampleJobSnippetRu: "Requirements: 3+ years in UX/UI product design. Mastery of Figma (Variables, Auto Layout, Component libraries). Developing enterprise design systems. Conducting quantitative usability testing and customer interviews. Accessibility standards (WCAG).",
    sampleJobSnippetEn: "Requirements: 3+ years in UX/UI product design. Mastery of Figma (Variables, Auto Layout, Component libraries). Developing enterprise design systems. Conducting quantitative usability testing and customer interviews. Accessibility standards (WCAG).",
    beforeResumeTextRu: `Maria Lebedeva — UX/UI Designer
Email: maria.design@example.com | Portfolio: behance.net/marialebe

About:
Creative designer with 3 years experience. Passionate about building attractive user interfaces for web and mobile.

Work:
Design Studio (2022 — Present)
UX/UI Designer
— Designed screens in Figma
— Created banners and icons
— Handed over designs to devs
— Brainstormed concepts

Freelance (2021 — 2022)
UI Designer
— Built landing pages for clients
— Redesigned mobile app screens

Skills:
Figma, Photoshop, Illustrator, UI Design, Creativity`,
    beforeResumeTextEn: `Maria Lebedeva — UX/UI Designer
Email: maria.design@example.com | Portfolio: behance.net/marialebe

About:
Creative designer with 3 years experience. Passionate about building attractive user interfaces for web and mobile.

Work:
Design Studio (2022 — Present)
UX/UI Designer
— Designed screens in Figma
— Created banners and icons
— Handed over designs to devs
— Brainstormed concepts

Freelance (2021 — 2022)
UI Designer
— Built landing pages for clients
— Redesigned mobile app screens

Skills:
Figma, Photoshop, Illustrator, UI Design, Creativity`,
    afterResumeTextRu: `Maria Lebedeva
Senior UX/UI Product Designer (Figma / Design Systems / User Research)
Remote | +1 (415) 555-0177 | maria.lebedeva.design@example.com | portfolio.maria-design.com | linkedin.com/in/maria-lebedeva-ux

PROFESSIONAL SUMMARY
Senior Product Designer with 5+ years crafting high-converting web and mobile experiences across iOS and Android. Expertise in multi-brand Figma design systems (Variables, Design Tokens), quantitative usability evaluation, and funnel conversion optimization. Lifted checkout completion by +24%.

TECHNICAL SKILLS
— UI & Prototyping: Figma (Variables, Auto Layout, Components), ProtoPie, Principle
— Design Systems: Design Tokens, Storybook alignment, Cross-platform Guidelines
— UX Research: Moderated testing, SUS benchmarking, Customer Interviews, CJM, Amplitude, Hotjar
— Accessibility: WCAG 2.1 AA compliance, Apple HIG, Material Design 3

WORK EXPERIENCE

NeoBank Fintech Ecosystem — Remote
Lead Product Designer | 2022 — Present
— Redesigned investment account opening and initial deposit flow, increasing completion conversion from 31% to 55% (+24 percentage points).
— Architected multi-platform design system in Figma comprising 320+ components and 140 semantic tokens, speeding up frontend sprint delivery by 30%.
— Conducted 48 user research interviews and usability test sessions, raising System Usability Scale (SUS) score from 64 to 86.
— Ensured WCAG 2.1 AA digital accessibility across all consumer banking flows.

Interface Lab Agency — Remote
Product Designer | 2020 — 2022
— Designed e-commerce mobile application from zero to 180k+ MAU, earning 4.8-star App Store rating.
— Partnered with growth teams on 14 A/B product experiments, achieving +16.4% lift in Add-to-Cart conversions.

EDUCATION
— British Higher School of Art & Design, Product & UX Design, 2020`,
    afterResumeTextEn: `Maria Lebedeva
Senior UX/UI Product Designer (Figma / Design Systems / User Research)
Remote | +1 (415) 555-0177 | maria.lebedeva.design@example.com | portfolio.maria-design.com | linkedin.com/in/maria-lebedeva-ux

PROFESSIONAL SUMMARY
Senior Product Designer with 5+ years crafting high-converting web and mobile experiences across iOS and Android. Expertise in multi-brand Figma design systems (Variables, Design Tokens), quantitative usability evaluation, and funnel conversion optimization. Lifted checkout completion by +24%.

TECHNICAL SKILLS
— UI & Prototyping: Figma (Variables, Auto Layout, Components), ProtoPie, Principle
— Design Systems: Design Tokens, Storybook alignment, Cross-platform Guidelines
— UX Research: Moderated testing, SUS benchmarking, Customer Interviews, CJM, Amplitude, Hotjar
— Accessibility: WCAG 2.1 AA compliance, Apple HIG, Material Design 3

WORK EXPERIENCE

NeoBank Fintech Ecosystem — Remote
Lead Product Designer | 2022 — Present
— Redesigned investment account opening and initial deposit flow, increasing completion conversion from 31% to 55% (+24 percentage points).
— Architected multi-platform design system in Figma comprising 320+ components and 140 semantic tokens, speeding up frontend sprint delivery by 30%.
— Conducted 48 user research interviews and usability test sessions, raising System Usability Scale (SUS) score from 64 to 86.
— Ensured WCAG 2.1 AA digital accessibility across all consumer banking flows.

Interface Lab Agency — Remote
Product Designer | 2020 — 2022
— Designed e-commerce mobile application from zero to 180k+ MAU, earning 4.8-star App Store rating.
— Partnered with growth teams on 14 A/B product experiments, achieving +16.4% lift in Add-to-Cart conversions.

EDUCATION
— British Higher School of Art & Design, Product & UX Design, 2020`
  }
,
{
    "slug": "chief-accountant",
    "category": "finance_legal",
    "roleRu": "Chief Accountant / Financial Controller (GAAP, QuickBooks, VAT, Tax Audit)",
    "roleEn": "Chief Accountant / Financial Controller (GAAP, QuickBooks, VAT, Tax Audit)",
    "level": "Senior / Head",
    "salaryRangeRu": "$2,500 — $4,500 / month",
    "salaryRangeEn": "$2,500 — $4,500 / month",
    "demandBadge": "💼 92% of jobs require a proven record of penalty-free tax filings",
    "metaDescriptionRu": "Chief Accountant resume case study with ATS audit breakdown. How to reach 96% match score with QuickBooks, GAAP, VAT compliance, and audit defense.",
    "metaDescriptionEn": "Chief Accountant resume case study with ATS audit breakdown. How to reach 96% match score with QuickBooks, GAAP, VAT compliance, and audit defense.",
    "beforeScore": 56,
    "afterScore": 96,
    "breakdown": {
      "hardSkills": 53,
      "quantMetrics": 15,
      "softSkills": 14,
      "atsLayout": 14
    },
    "flawsRu": [
      "Vague duty descriptions without volume of documents or tax regimes specified.",
      "Missing critical tools: QuickBooks Online, Gusto, Bill.com/Ramp, VAT calculation and ledger audit.",
      "No measurable achievements regarding tax audits or financial penalty prevention."
    ],
    "flawsEn": [
      "Vague duty descriptions without volume of documents or tax regimes specified.",
      "Missing critical tools: QuickBooks Online, Gusto, Bill.com/Ramp, VAT calculation and ledger audit.",
      "No measurable achievements regarding tax audits or financial penalty prevention."
    ],
    "improvementsRu": [
      "Applied Google XYZ formula: highlighted company headcount, document volume, and successful defense in 4 tax audits.",
      "Seamlessly integrated essential keywords: GAAP, IFRS, VAT, QuickBooks, Electronic Invoicing, Tax Reporting.",
      "Converted to Harvard single-column ATS layout."
    ],
    "improvementsEn": [
      "Applied Google XYZ formula: highlighted company headcount, document volume, and successful defense in 4 tax audits.",
      "Seamlessly integrated essential keywords: GAAP, IFRS, VAT, QuickBooks, Electronic Invoicing, Tax Reporting.",
      "Converted to Harvard single-column ATS layout."
    ],
    "targetSkills": [
      "QuickBooks Online",
      "Xero",
      "GAAP",
      "IFRS",
      "VAT",
      "Accounts Payable",
      "Tax Reporting",
      "Bill.com (AP Automation)",
      "Bank Reconciliation",
      "Audit Preparation"
    ],
    "sampleJobSnippetRu": "Seeking Chief Accountant. Requirements: Full-cycle financial and tax accounting in QuickBooks Online, VAT calculation, tax authority reporting, accounts payable control, electronic invoicing.",
    "sampleJobSnippetEn": "Seeking Chief Accountant. Requirements: Full-cycle financial and tax accounting in QuickBooks Online, VAT calculation, tax authority reporting, accounts payable control, electronic invoicing.",
    "beforeResumeTextRu": "Anna Smirnova\nAccountant\nExperience: 5 years managing accounting. Handled invoices, reconciliation with vendors. Used QuickBooks. Submitted reports.\nSkills: QuickBooks, accounting, responsibility.",
    "beforeResumeTextEn": "Anna Smirnova\nAccountant\nExperience: 5 years managing accounting. Handled invoices, reconciliation with vendors. Used QuickBooks. Submitted reports.\nSkills: QuickBooks, accounting, responsibility.",
    "afterResumeTextRu": "Anna Smirnova\nChief Accountant | +1 (415) 555-0111 | anna.smirnova@email.com\n\nPROFESSIONAL SUMMARY\nChief Accountant with 6+ years managing full-cycle accounting and tax reporting (GAAP, IFRS). Expert in QuickBooks Online, VAT, profit tax compliance, and tax audit defense without penalties.\n\nEXPERIENCE\nChief Accountant — Northgate Commerce Group (2021 — Present)\n• Directed complete tax and financial reporting (GAAP, IFRS) for operations exceeding $24M annually.\n• Reconciled VAT and ledger reporting in QuickBooks Online, preventing tax exposure risks of $380K.\n• Automated accounts payable via Bill.com and Ramp, slashing monthly close cycle from 10 to 4 business days.\n• Defended company interests across 4 tax audits with 100% compliance record and zero fines.\n\nCORE SKILLS\nQuickBooks Online, Gusto, GAAP, IFRS, VAT, Tax Auditing, Electronic Invoicing, Bank Reconciliation, Financial Reporting.",
    "afterResumeTextEn": "Anna Smirnova\nChief Accountant | +1 (415) 555-0111 | anna.smirnova@email.com\n\nPROFESSIONAL SUMMARY\nChief Accountant with 6+ years managing full-cycle accounting and tax reporting (GAAP, IFRS). Expert in QuickBooks Online, VAT, profit tax compliance, and tax audit defense without penalties.\n\nEXPERIENCE\nChief Accountant — Northgate Commerce Group (2021 — Present)\n• Directed complete tax and financial reporting (GAAP, IFRS) for operations exceeding $24M annually.\n• Reconciled VAT and ledger reporting in QuickBooks Online, preventing tax exposure risks of $380K.\n• Automated accounts payable via Bill.com and Ramp, slashing monthly close cycle from 10 to 4 business days.\n• Defended company interests across 4 tax audits with 100% compliance record and zero fines.\n\nCORE SKILLS\nQuickBooks Online, Gusto, GAAP, IFRS, VAT, Tax Auditing, Electronic Invoicing, Bank Reconciliation, Financial Reporting."
  },
  {
    "slug": "b2b-sales-lead",
    "category": "sales",
    "roleRu": "Head of B2B Sales / Senior Commercial Manager",
    "roleEn": "Head of B2B Sales / Senior Commercial Manager",
    "level": "Lead / Head",
    "salaryRangeRu": "$3,000 — $6,000 / month",
    "salaryRangeEn": "$3,000 — $6,000 / month",
    "demandBadge": "📈 88% of employers look for a proven track record of exceeding quota",
    "metaDescriptionRu": "Head of B2B Sales resume case study with ATS audit breakdown. Boost match score from 58% to 95% with CRM metrics, deal sizes, and C-level negotiation tracking.",
    "metaDescriptionEn": "Head of B2B Sales resume case study with ATS audit breakdown. Boost match score from 58% to 95% with CRM metrics, deal sizes, and C-level negotiation tracking.",
    "beforeScore": 58,
    "afterScore": 95,
    "breakdown": {
      "hardSkills": 52,
      "quantMetrics": 15,
      "softSkills": 14,
      "atsLayout": 14
    },
    "flawsRu": [
      "Generic duty verbs without revenue numbers, conversion metrics, or deal velocity.",
      "Missing modern CRM tooling: Salesforce, HubSpot, pipeline stages, and accounts receivable control.",
      "No track record of enterprise C-level negotiations."
    ],
    "flawsEn": [
      "Generic duty verbs without revenue numbers, conversion metrics, or deal velocity.",
      "Missing modern CRM tooling: Salesforce, HubSpot, pipeline stages, and accounts receivable control.",
      "No track record of enterprise C-level negotiations."
    ],
    "improvementsRu": [
      "Enhanced experience bullets with quantified revenue growth (+42%) and deal cycle reduction from 35 to 14 days.",
      "Integrated domain keywords: B2B Sales, Salesforce, C-Level Negotiations, Sales Funnel, LTV/CAC.",
      "Eliminated formatting bottlenecks for 100% ATS readability."
    ],
    "improvementsEn": [
      "Enhanced experience bullets with quantified revenue growth (+42%) and deal cycle reduction from 35 to 14 days.",
      "Integrated domain keywords: B2B Sales, Salesforce, C-Level Negotiations, Sales Funnel, LTV/CAC.",
      "Eliminated formatting bottlenecks for 100% ATS readability."
    ],
    "targetSkills": [
      "B2B Sales",
      "Salesforce",
      "HubSpot",
      "Quota Attainment (KPI)",
      "C-Level Negotiations",
      "Cold Outreach",
      "Accounts Receivable",
      "Sales Pipeline",
      "Average Deal Size Growth"
    ],
    "sampleJobSnippetRu": "Hiring Head of B2B Sales. Responsibilities: quota attainment, CRM governance in Salesforce/HubSpot, leading high-stakes negotiations with C-level stakeholders, managing accounts receivable.",
    "sampleJobSnippetEn": "Hiring Head of B2B Sales. Responsibilities: quota attainment, CRM governance in Salesforce/HubSpot, leading high-stakes negotiations with C-level stakeholders, managing accounts receivable.",
    "beforeResumeTextRu": "Dmitry Orlov\nSales Manager\nExperience: 4 years in sales. Cold calling, meetings, closing deals. Managed contracts.\nSkills: sales, communication.",
    "beforeResumeTextEn": "Dmitry Orlov\nSales Manager\nExperience: 4 years in sales. Cold calling, meetings, closing deals. Managed contracts.\nSkills: sales, communication.",
    "afterResumeTextRu": "Dmitry Orlov\nHead of B2B Sales | +1 (415) 555-0122 | dmitry.orlov@email.com\n\nPROFESSIONAL SUMMARY\nCommercial sales leader with 6+ years driving B2B revenue and leading teams up to 15 reps. Track record of delivering 115-135% quota achievement.\n\nEXPERIENCE\nHead of B2B Sales — TradeVector Solutions (2021 — Present)\n• Built enterprise B2B sales pipeline, accelerating annual revenue by 42% ($1.8M to $2.6M).\n• Standardized Salesforce funnel stages and trigger automations, slashing sales velocity from 35 to 14 days.\n• Closed 18 strategic key enterprise accounts with average deal size of $120K.\n• Reduced overdue receivables from 16% to 2.1% of total portfolio.\n\nCORE SKILLS\nB2B Sales, Salesforce, HubSpot, Quota Attainment, C-Level Negotiations, Pipeline Optimization, Deal Closing, Sales Leadership.",
    "afterResumeTextEn": "Dmitry Orlov\nHead of B2B Sales | +1 (415) 555-0122 | dmitry.orlov@email.com\n\nPROFESSIONAL SUMMARY\nCommercial sales leader with 6+ years driving B2B revenue and leading teams up to 15 reps. Track record of delivering 115-135% quota achievement.\n\nEXPERIENCE\nHead of B2B Sales — TradeVector Solutions (2021 — Present)\n• Built enterprise B2B sales pipeline, accelerating annual revenue by 42% ($1.8M to $2.6M).\n• Standardized Salesforce funnel stages and trigger automations, slashing sales velocity from 35 to 14 days.\n• Closed 18 strategic key enterprise accounts with average deal size of $120K.\n• Reduced overdue receivables from 16% to 2.1% of total portfolio.\n\nCORE SKILLS\nB2B Sales, Salesforce, HubSpot, Quota Attainment, C-Level Negotiations, Pipeline Optimization, Deal Closing, Sales Leadership."
  },
  {
    "slug": "head-of-marketing",
    "category": "marketing",
    "roleRu": "Head of Marketing / Lead Performance Marketer",
    "roleEn": "Head of Marketing / Lead Performance Marketer",
    "level": "Lead / Head",
    "salaryRangeRu": "$3,500 — $6,000 / month",
    "salaryRangeEn": "$3,500 — $6,000 / month",
    "demandBadge": "🎯 94% of companies require proven experience quantifying CAC, CPL, and full-funnel analytics",
    "metaDescriptionRu": "Head of Marketing resume case study with ATS audit breakdown. Boost match score to 96% with performance marketing, CAC/LTV metrics, and GA4 tracking.",
    "metaDescriptionEn": "Head of Marketing resume case study with ATS audit breakdown. Boost match score to 96% with performance marketing, CAC/LTV metrics, and GA4 tracking.",
    "beforeScore": 57,
    "afterScore": 96,
    "breakdown": {
      "hardSkills": 53,
      "quantMetrics": 15,
      "softSkills": 14,
      "atsLayout": 14
    },
    "flawsRu": [
      "Unquantified achievements: managed ads, handled social media without ROMI, CAC, or CPL metrics.",
      "Missing end-to-end analytics tools: Google Analytics 4, cohort analysis, and A/B test experiments.",
      "Non-standard layout failing automated ATS filters."
    ],
    "flawsEn": [
      "Unquantified achievements: managed ads, handled social media without ROMI, CAC, or CPL metrics.",
      "Missing end-to-end analytics tools: Google Analytics 4, cohort analysis, and A/B test experiments.",
      "Non-standard layout failing automated ATS filters."
    ],
    "improvementsRu": [
      "Quantified impact metrics: reduced CPL by 32%, scaled organic search traffic 3.2x with monthly budget of $80K.",
      "Integrated essential keywords: Google Ads, Full-funnel Analytics, SEO, A/B Testing, Lead Gen, CAC/LTV.",
      "Full compliance with automated ATS readers."
    ],
    "improvementsEn": [
      "Quantified impact metrics: reduced CPL by 32%, scaled organic search traffic 3.2x with monthly budget of $80K.",
      "Integrated essential keywords: Google Ads, Full-funnel Analytics, SEO, A/B Testing, Lead Gen, CAC/LTV.",
      "Full compliance with automated ATS readers."
    ],
    "targetSkills": [
      "Google Ads",
      "Meta Ads",
      "Full-Funnel Analytics",
      "Google Analytics 4",
      "GA4",
      "SEO Optimization",
      "A/B Testing",
      "Lead Generation",
      "CPA / CPL / CAC",
      "Budget Management"
    ],
    "sampleJobSnippetRu": "Seeking Head of Marketing. Responsibilities: manage multi-million ad budgets, implement full-funnel attribution in GA4, optimize CAC/CPL, scale paid channels and organic search acquisition.",
    "sampleJobSnippetEn": "Seeking Head of Marketing. Responsibilities: manage multi-million ad budgets, implement full-funnel attribution in GA4, optimize CAC/CPL, scale paid channels and organic search acquisition.",
    "beforeResumeTextRu": "Olga Kovaleva\nMarketer\nExperience: 5 years in marketing. Ran PPC and social ads. Wrote website copy. Looked at analytics.\nSkills: marketing, ads, copy.",
    "beforeResumeTextEn": "Olga Kovaleva\nMarketer\nExperience: 5 years in marketing. Ran PPC and social ads. Wrote website copy. Looked at analytics.\nSkills: marketing, ads, copy.",
    "afterResumeTextRu": "Olga Kovaleva\nHead of Marketing | +1 (415) 555-0133 | olga.kovaleva@email.com\n\nPROFESSIONAL SUMMARY\nData-driven marketing executive with 6+ years scaling user acquisition on $80K+ monthly budgets. Specialized in performance marketing, attribution modeling, and CAC reduction.\n\nEXPERIENCE\nHead of Marketing — FinTech Marketplace (2021 — Present)\n• Directed multi-channel acquisition (Google Ads, Paid Social), delivering 8,500+ qualified leads per month.\n• Implemented full-funnel attribution in Google Analytics 4, slashing cost-per-lead (CPL) by 32%.\n• Executed systematic A/B testing roadmap, lifting website conversion rate from 2.8% to 5.4%.\n• Expanded organic search acquisition (SEO) 3.2x year-over-year.\n\nCORE SKILLS\nGoogle Ads, Performance Marketing, Full-Funnel Analytics, GA4, SEO, A/B Testing, Lead Generation, CAC/LTV, Budget Allocation.",
    "afterResumeTextEn": "Olga Kovaleva\nHead of Marketing | +1 (415) 555-0133 | olga.kovaleva@email.com\n\nPROFESSIONAL SUMMARY\nData-driven marketing executive with 6+ years scaling user acquisition on $80K+ monthly budgets. Specialized in performance marketing, attribution modeling, and CAC reduction.\n\nEXPERIENCE\nHead of Marketing — FinTech Marketplace (2021 — Present)\n• Directed multi-channel acquisition (Google Ads, Paid Social), delivering 8,500+ qualified leads per month.\n• Implemented full-funnel attribution in Google Analytics 4, slashing cost-per-lead (CPL) by 32%.\n• Executed systematic A/B testing roadmap, lifting website conversion rate from 2.8% to 5.4%.\n• Expanded organic search acquisition (SEO) 3.2x year-over-year.\n\nCORE SKILLS\nGoogle Ads, Performance Marketing, Full-Funnel Analytics, GA4, SEO, A/B Testing, Lead Generation, CAC/LTV, Budget Allocation."
  },
  {
    "slug": "corporate-lawyer",
    "category": "finance_legal",
    "roleRu": "Lead Corporate Lawyer / Head of Legal",
    "roleEn": "Lead Corporate Lawyer / Head of Legal",
    "level": "Senior / Head",
    "salaryRangeRu": "$2,800 — $5,000 / month",
    "salaryRangeEn": "$2,800 — $5,000 / month",
    "demandBadge": "⚖️ 89% of companies require hands-on arbitration and contract experience",
    "metaDescriptionRu": "Corporate Lawyer resume case study with ATS audit breakdown. Elevate match rate to 95% highlighting arbitration victories, contracts, compliance, and risk mitigation.",
    "metaDescriptionEn": "Corporate Lawyer resume case study with ATS audit breakdown. Elevate match rate to 95% highlighting arbitration victories, contracts, compliance, and risk mitigation.",
    "beforeScore": 55,
    "afterScore": 95,
    "breakdown": {
      "hardSkills": 52,
      "quantMetrics": 15,
      "softSkills": 14,
      "atsLayout": 14
    },
    "flawsRu": [
      "Vague descriptions: drafted contracts, represented in court without dispute values or win rates.",
      "Missing regulatory and litigation keywords: Corporate Law, Commercial Arbitration, Antitrust (FAS), Due Diligence.",
      "No measurable data on contract turnaround optimization."
    ],
    "flawsEn": [
      "Vague descriptions: drafted contracts, represented in court without dispute values or win rates.",
      "Missing regulatory and litigation keywords: Corporate Law, Commercial Arbitration, Antitrust (FAS), Due Diligence.",
      "No measurable data on contract turnaround optimization."
    ],
    "improvementsRu": [
      "Quantified litigation record: 92% favorable rulings, $45M+ protected from damages.",
      "Integrated legal keywords: Contract Governance, Arbitration, Corporate Governance, Legal Due Diligence, Compliance.",
      "Harvard ATS layout compatibility."
    ],
    "improvementsEn": [
      "Quantified litigation record: 92% favorable rulings, $2.4M+ protected from damages.",
      "Integrated legal keywords: Contract Governance, Arbitration, Corporate Governance, Legal Due Diligence, Compliance.",
      "Harvard ATS layout compatibility."
    ],
    "targetSkills": [
      "Contract Drafting",
      "Claims & Dispute Resolution",
      "Commercial Arbitration",
      "Corporate Law",
      "Legal Due Diligence",
      "Contract Negotiation",
      "Regulatory Compliance",
      "Employment & Civil Law"
    ],
    "sampleJobSnippetRu": "Seeking Lead Corporate Counsel. Responsibilities: full-cycle legal operations, complex contract negotiation, arbitration representation, dispute resolution, regulatory compliance.",
    "sampleJobSnippetEn": "Seeking Lead Corporate Counsel. Responsibilities: full-cycle legal operations, complex contract negotiation, arbitration representation, dispute resolution, regulatory compliance.",
    "beforeResumeTextRu": "Sergey Vasiliev\nLawyer\nExperience: 6 years in legal. Drafted supply contracts. Attended courts. Wrote claims. Consulted management.\nSkills: law, contracts, litigation.",
    "beforeResumeTextEn": "Sergey Vasiliev\nLawyer\nExperience: 6 years in legal. Drafted supply contracts. Attended courts. Wrote claims. Consulted management.\nSkills: law, contracts, litigation.",
    "afterResumeTextRu": "Sergey Vasiliev\nLead Corporate Counsel | +1 (415) 444-55-66 | sergey.vasiliev@email.com\n\nPROFESSIONAL SUMMARY\nCorporate attorney with 6+ years handling commercial contracts, dispute arbitration, and regulatory compliance.\n\nEXPERIENCE\nLead Corporate Counsel — Energy Industrial Holding (2021 — Present)\n• Governed full-cycle commercial contracting with portfolio exceeding $850M.\n• Won 22 commercial arbitration cases, safeguarding over $45M in contested claims (92% win rate).\n• Cut contract review turnaround from 14 to 4 business days.\n• Led antitrust compliance audits with zero penalty record.\n\nCORE SKILLS\nContract Negotiation, Commercial Arbitration, Corporate Governance, Regulatory Compliance, Legal Risk Assessment, Civil Law.",
    "afterResumeTextEn": "Sergey Vasiliev\nLead Corporate Counsel | +1 (415) 555-0144 | sergey.vasiliev@email.com\n\nPROFESSIONAL SUMMARY\nCorporate attorney with 6+ years handling commercial contracts, dispute arbitration, and regulatory compliance.\n\nEXPERIENCE\nLead Corporate Counsel — Energy Industrial Holding (2021 — Present)\n• Governed full-cycle commercial contracting with portfolio exceeding $45M.\n• Won 22 commercial arbitration cases, safeguarding over $2.4M in contested claims (92% win rate).\n• Cut contract review turnaround from 14 to 4 business days.\n• Led antitrust compliance audits with zero penalty record.\n\nCORE SKILLS\nContract Negotiation, Commercial Arbitration, Corporate Governance, Regulatory Compliance, Legal Risk Assessment, Civil Law."
  },
  {
    "slug": "head-of-logistics",
    "category": "management_hr_logistics",
    "roleRu": "Head of Logistics & Supply Chain (SCM, WMS, Customs)",
    "roleEn": "Head of Logistics & Supply Chain (SCM, WMS, Customs)",
    "level": "Senior / Head",
    "salaryRangeRu": "$2,400 — $4,200 / month",
    "salaryRangeEn": "$2,400 — $4,200 / month",
    "demandBadge": "🚛 91% of companies screen for WMS, Incoterms, and cost optimization",
    "metaDescriptionRu": "Head of Logistics resume case study with ATS audit breakdown. Reach 96% match score with SCM, WMS, Incoterms, and freight optimization.",
    "metaDescriptionEn": "Head of Logistics resume case study with ATS audit breakdown. Reach 96% match score with SCM, WMS, Incoterms, and freight optimization.",
    "beforeScore": 59,
    "afterScore": 96,
    "breakdown": {
      "hardSkills": 53,
      "quantMetrics": 15,
      "softSkills": 14,
      "atsLayout": 14
    },
    "flawsRu": [
      "Vague bullet points without OTIF delivery metrics, freight cost reductions, or warehouse scale.",
      "Missing critical terms: Incoterms, WMS automation, customs clearance, and SCM planning.",
      "No inventory accuracy numbers."
    ],
    "flawsEn": [
      "Vague bullet points without OTIF delivery metrics, freight cost reductions, or warehouse scale.",
      "Missing critical terms: Incoterms, WMS automation, customs clearance, and SCM planning.",
      "No inventory accuracy numbers."
    ],
    "improvementsRu": [
      "Quantified achievements: reduced transport expenses by 19%, OTIF delivery accuracy 98.6%, managed 12,000 sqm warehouse.",
      "Integrated industry keywords: SCM, WMS, Customs Clearance, Incoterms, Route Optimization, Inventory Control.",
      "Clean Harvard ATS layout."
    ],
    "improvementsEn": [
      "Quantified achievements: reduced transport expenses by 19%, OTIF delivery accuracy 98.6%, managed 12,000 sqm warehouse.",
      "Integrated industry keywords: SCM, WMS, Customs Clearance, Incoterms, Route Optimization, Inventory Control.",
      "Clean Harvard ATS layout."
    ],
    "targetSkills": [
      "Supply Chain Management (SCM)",
      "Warehouse Management (WMS)",
      "Customs Clearance",
      "International Trade",
      "Incoterms",
      "Transportation Logistics",
      "Cost Optimization",
      "OTIF Standards"
    ],
    "sampleJobSnippetRu": "Seeking Head of Logistics & SCM. Requirements: supply chain management, WMS warehouse control, international freight via Incoterms, customs operations, freight cost reduction, OTIF performance.",
    "sampleJobSnippetEn": "Seeking Head of Logistics & SCM. Requirements: supply chain management, WMS warehouse control, international freight via Incoterms, customs operations, freight cost reduction, OTIF performance.",
    "beforeResumeTextRu": "Mikhail Kuznetsov\nLogistics Coordinator\nExperience: 5 years in logistics. Arranged truck shipments, talked to carriers. Managed warehouse inventory.\nSkills: logistics, shipping.",
    "beforeResumeTextEn": "Mikhail Kuznetsov\nLogistics Coordinator\nExperience: 5 years in logistics. Arranged truck shipments, talked to carriers. Managed warehouse inventory.\nSkills: logistics, shipping.",
    "afterResumeTextRu": "Mikhail Kuznetsov\nHead of Logistics & Supply Chain | +1 (415) 555-66-77 | mikhail.kuznetsov@email.com\n\nPROFESSIONAL SUMMARY\nSupply chain executive with 7+ years managing warehouse facilities (12,000 sqm), WMS deployments, and international freight operations under Incoterms.\n\nEXPERIENCE\nHead of Logistics & SCM — Global Logistics (2021 — Present)\n• Governed supply chain network handling 180+ tons daily freight throughput.\n• Deployed automated WMS barcoding, accelerating pick-and-pack speed by 35%.\n• Optimized international multimodal routes from Asia, slashing delivery lead times by 5 days.\n• Cut annual freight procurement spending by $14.8M.\n\nCORE SKILLS\nSupply Chain Management (SCM), WMS Automation, Customs Clearance, Incoterms, Route Optimization, Freight Procurement, OTIF Compliance.",
    "afterResumeTextEn": "Mikhail Kuznetsov\nHead of Logistics & Supply Chain | +1 (415) 555-0155 | mikhail.kuznetsov@email.com\n\nPROFESSIONAL SUMMARY\nSupply chain executive with 7+ years managing warehouse facilities (12,000 sqm), WMS deployments, and international freight operations under Incoterms.\n\nEXPERIENCE\nHead of Logistics & SCM — Global Logistics (2021 — Present)\n• Governed supply chain network handling 180+ tons daily freight throughput.\n• Deployed automated WMS barcoding, accelerating pick-and-pack speed by 35%.\n• Optimized international multimodal routes from Asia, slashing delivery lead times by 5 days.\n• Cut annual freight procurement spending by $180K.\n\nCORE SKILLS\nSupply Chain Management (SCM), WMS Automation, Customs Clearance, Incoterms, Route Optimization, Freight Procurement, OTIF Compliance."
  },
  {
    "slug": "hr-business-partner",
    "category": "management_hr_logistics",
    "roleRu": "HR Business Partner (HRBP) / Head of Talent Acquisition",
    "roleEn": "HR Business Partner (HRBP) / Head of Talent Acquisition",
    "level": "Senior / Lead",
    "salaryRangeRu": "$2,500 — $4,500 / month",
    "salaryRangeEn": "$2,500 — $4,500 / month",
    "demandBadge": "👥 86% of employers require Time-to-Hire reduction and eNPS measurement",
    "metaDescriptionRu": "HR Business Partner resume case study with ATS audit breakdown. Elevate match rate to 96% showcasing reduced Time-to-Hire, Greenhouse ATS workflows, and eNPS.",
    "metaDescriptionEn": "HR Business Partner resume case study with ATS audit breakdown. Elevate match rate to 96% showcasing reduced Time-to-Hire, Greenhouse ATS workflows, and eNPS.",
    "beforeScore": 56,
    "afterScore": 96,
    "breakdown": {
      "hardSkills": 52,
      "quantMetrics": 15,
      "softSkills": 15,
      "atsLayout": 14
    },
    "flawsRu": [
      "Unquantified statements: hired people, conducted interviews without Time-to-Hire or volume data.",
      "Missing modern recruitment tech: Greenhouse, Lever, applicant tracking, competency-based assessments.",
      "No retention or eNPS satisfaction metrics."
    ],
    "flawsEn": [
      "Unquantified statements: hired people, conducted interviews without Time-to-Hire or volume data.",
      "Missing modern recruitment tech: Greenhouse, Lever, applicant tracking, competency-based assessments.",
      "No retention or eNPS satisfaction metrics."
    ],
    "improvementsRu": [
      "Demonstrated quantifiable impact: slashed Time-to-Hire from 45 to 21 days, closed 140+ roles annually, 94% retention.",
      "Integrated industry keywords: Full-cycle Recruiting, Competency Interviews, Greenhouse ATS, Onboarding, eNPS, Employer Brand.",
      "Formatted into Harvard ATS single-column design."
    ],
    "improvementsEn": [
      "Demonstrated quantifiable impact: slashed Time-to-Hire from 45 to 21 days, closed 140+ roles annually, 94% retention.",
      "Integrated industry keywords: Full-cycle Recruiting, Competency Interviews, Greenhouse ATS, Onboarding, eNPS, Employer Brand.",
      "Formatted into Harvard ATS single-column design."
    ],
    "targetSkills": [
      "Full-Cycle Recruiting",
      "Competency-Based Interviews",
      "ATS Workflows (Greenhouse, Lever)",
      "Employee Onboarding",
      "Time-to-Hire Reduction",
      "Employer Branding",
      "eNPS & Retention Metrics"
    ],
    "sampleJobSnippetRu": "Seeking HR Business Partner. Responsibilities: lead full-cycle talent acquisition, manage ATS pipelines (Greenhouse/Greenhouse), conduct behavioral interviews, accelerate Time-to-Hire, design onboarding programs.",
    "sampleJobSnippetEn": "Seeking HR Business Partner. Responsibilities: lead full-cycle talent acquisition, manage ATS pipelines (Greenhouse/Lever), conduct behavioral interviews, accelerate Time-to-Hire, design onboarding programs.",
    "beforeResumeTextRu": "Ekaterina Morozova\nHR Specialist\nExperience: 5 years in HR. Posted jobs on job boards, screened resumes, interviewed candidates. Onboarded hires.\nSkills: recruiting, HR.",
    "beforeResumeTextEn": "Ekaterina Morozova\nHR Specialist\nExperience: 5 years in HR. Posted jobs on job boards, screened resumes, interviewed candidates. Onboarded hires.\nSkills: recruiting, HR.",
    "afterResumeTextRu": "Ekaterina Morozova\nHR Business Partner / Head of Talent Acquisition | +1 (415) 666-77-88 | ekaterina.morozova@email.com\n\nPROFESSIONAL SUMMARY\nHR Business Partner with 6+ years designing full-cycle talent acquisition, behavioral interviewing, and retention frameworks.\n\nEXPERIENCE\nHR Business Partner — TechnoLab Innovations (2021 — Present)\n• Managed full-cycle recruitment across 6 business divisions, closing 140+ complex hires annually.\n• Implemented Greenhouse ATS workflows, slashing Time-to-Hire by 53% (from 45 to 21 days).\n• Redesigned onboarding experience, elevating 90-day retention to 94%.\n• Boosted company eNPS from 54% to 82%.\n\nCORE SKILLS\nFull-Cycle Recruiting, Competency Interviews, Greenhouse ATS, Onboarding, Time-to-Hire Optimization, Employer Branding, eNPS, Talent Retention.",
    "afterResumeTextEn": "Ekaterina Morozova\nHR Business Partner / Head of Talent Acquisition | +1 (415) 555-0166 | ekaterina.morozova@email.com\n\nPROFESSIONAL SUMMARY\nHR Business Partner with 6+ years designing full-cycle talent acquisition, behavioral interviewing, and retention frameworks.\n\nEXPERIENCE\nHR Business Partner — TechnoLab Innovations (2021 — Present)\n• Managed full-cycle recruitment across 6 business divisions, closing 140+ complex hires annually.\n• Implemented Greenhouse ATS workflows, slashing Time-to-Hire by 53% (from 45 to 21 days).\n• Redesigned onboarding experience, elevating 90-day retention to 94%.\n• Boosted company eNPS from 54% to 82%.\n\nCORE SKILLS\nFull-Cycle Recruiting, Competency Interviews, Greenhouse ATS, Onboarding, Time-to-Hire Optimization, Employer Branding, eNPS, Talent Retention."
  }
];

export function getResumeExampleBySlug(slug: string): SeoResumeExample | undefined {
  return SEO_RESUME_EXAMPLES.find((ex) => ex.slug === slug);
}
