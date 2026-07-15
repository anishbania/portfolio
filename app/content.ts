import {
  Activity, Blocks, Braces, CloudCog, Code2, Database, FlaskConical,
  GitBranch, ServerCog, ShieldCheck,
} from "lucide-react";

export const profile = {
  name: "Anish Baniya",
  title: "Senior .NET Backend Engineer",
  email: "anishbaniya6@gmail.com",
  location: "Kathmandu, Nepal",
  github: "https://github.com/anishbania",
  linkedin: "https://www.linkedin.com/in/anish-baniya/",
  resume: "/Anish_Baniya_Dotnet_Developer.pdf",
};

export const skillGroups = [
  { title: "Languages & frameworks", icon: Code2, items: ["C#", ".NET 4.7+ / 6–9", "ASP.NET Web API", "ASP.NET MVC", "Angular", "TypeScript"] },
  { title: "Architecture", icon: Blocks, items: ["Clean Architecture", "Repository Pattern", "CQRS", "Dependency Injection", "SOLID", "AutoMapper"] },
  { title: "Infrastructure", icon: CloudCog, items: ["IIS", "Docker", "GitHub Actions CI/CD", "Azure App Service", "AKS"] },
  { title: "Data", icon: Database, items: ["MSSQL", "Dapper", "EF Core", "SSMS", "Indexing", "Query tuning"] },
  { title: "Testing & contracts", icon: FlaskConical, items: ["xUnit", "Moq", "Integration tests", "Postman", "Swagger / OpenAPI"] },
  { title: "Observability", icon: Activity, items: ["Serilog", "NLog", "Application Insights", "Structured logging", "Alerts"] },
];

export const roles = [
  {
    company: "Softech Foundation",
    role: ".NET Developer",
    location: "Kathmandu",
    period: "May 2023 — Present",
    summary: "Backend ownership spanning API architecture, data performance, production delivery, integrations, and operational reliability.",
    bullets: [
      "Lead REST API design in .NET 6/8 using Clean Architecture and Repository patterns.",
      "Optimized MSSQL and Dapper hot paths through indexing and query tuning, reducing response times by approximately 25–35%.",
      "Deploy and operate applications on IIS and Azure App Service with environment configuration, logging, and stable app pools.",
      "Build Windows Services and Azure Functions for reconciliation, notifications, and scheduled batch processing.",
      "Integrate Stripe and notification APIs with reliable webhooks and idempotency checks.",
      "Write xUnit and Moq unit/integration tests to improve coverage across critical paths.",
      "Use AutoMapper, Serilog, centralized logging, and alerting to reduce incident-response time.",
      "Partner with Angular teams on API contracts and end-to-end delivery in Agile sprints.",
    ],
  },
  {
    company: "TeamOne Technologies",
    role: "Junior .NET Developer",
    location: "Lalitpur",
    period: "Aug 2022 — Apr 2023",
    summary: "Delivered secure ASP.NET Core product features while strengthening automated delivery and collaborative engineering practice.",
    bullets: [
      "Built ASP.NET Core web features in close collaboration with Angular engineers.",
      "Delivered secure upload workflows, Azure Storage media handling, and JWT/OAuth2 authorization.",
      "Created GitHub Actions pipelines that automated tests and staging/production deployment.",
      "Contributed through reviews and pair programming, and mentored interns on testing and SOLID design.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    name: "Insurance Suite",
    label: "Enterprise insurance platform",
    icon: ShieldCheck,
    summary: "Three insurance applications delivered from system design to production, combining secure policy workflows with dependable financial automation.",
    architecture: ["Angular clients", "ASP.NET Core APIs", "RBAC + validation", "EF Core / SQL Server", "Hangfire workers"],
    outcome: "Reduced manual data entry and reconciliation errors through automated premium settlement processing.",
    contributions: [
      "Led full-stack development across three insurance applications from system design through production delivery.",
      "Architected role-based access control, server/client validation, and secure file-upload pipelines.",
      "Built REST APIs and third-party integrations with Hangfire-powered workflows and scheduled tasks.",
      "Containerized services with Docker Compose for environment parity and on-premise deployments.",
      "Engineered GitHub Actions CI/CD for build, test, and deployment, supported by operational runbooks.",
      "Improved stability with xUnit tests, centralized logging, and SQL performance tuning.",
      "Automated premium reconciliation and settlement processing for financial operations.",
    ],
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "Angular", "Hangfire", "Docker", "GitHub Actions"],
  },
  {
    number: "02",
    name: "Ride-Sharing App",
    label: "Real-time mobility infrastructure",
    icon: GitBranch,
    summary: "A high-concurrency platform for live location, geo-aware dispatch, deterministic pricing, automated billing, and observable cloud delivery.",
    architecture: ["Rider / driver clients", "Kestrel + SignalR", "Matching service", "SQL Spatial + Redis GEO", "Hangfire + AKS"],
    outcome: "Enabled ultra-low-latency driver discovery with a horizontally scalable, observable Azure deployment.",
    contributions: [
      "Engineered an asynchronous ASP.NET Core and SignalR backend for high concurrent-user loads and live updates.",
      "Combined SQL Server Spatial and Redis GEO for ultra-low-latency driver-to-rider matching.",
      "Created a deterministic pricing service with validated rules and Redis-cached rate tables.",
      "Used Hangfire for matchmaking, automated billing, and financial reconciliation workflows.",
      "Designed Azure-native delivery across AKS and App Services using Docker and automated CI/CD.",
      "Added centralized Serilog, distributed tracing, metrics, and Application Insights alerts.",
      "Applied indexing, query tuning, connection pooling, and multi-tier caching for peak-load throughput.",
    ],
    stack: ["ASP.NET Core", "Kestrel", "SignalR", "SQL Spatial", "Redis GEO", "Hangfire", "AKS", "Serilog"],
  },
];

export const principles = [
  { icon: Braces, title: "Contracts before code", copy: "Clear API boundaries and predictable failure modes keep teams moving safely." },
  { icon: ServerCog, title: "Own production", copy: "Delivery, observability, recovery, and performance are part of the system—not afterthoughts." },
  { icon: ShieldCheck, title: "Reliability by design", copy: "Idempotency, validation, tests, and secure defaults turn edge cases into known behavior." },
];
