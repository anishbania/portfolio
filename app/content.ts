import {
  Activity, Blocks, Braces, CloudCog, Code2, Database, FlaskConical,
  GitBranch, ServerCog, ShieldCheck,
} from "lucide-react";

export const profile = {
  name: "Anish Baniya",
  title: "Software Engineer",
  email: "anishbaniya6@gmail.com",
  location: "Kathmandu, Nepal",
  github: "https://github.com/anishbania",
  linkedin: "https://www.linkedin.com/in/anish-baniya/",
  resume: "/Anish_Baniya_Dotnet_Developer.pdf",
};

export const skillGroups = [
  { title: "Languages & frameworks", icon: Code2, items: ["C#", ".NET 6–9", "ASP.NET Core", "Angular", "TypeScript"] },
  { title: "Architecture", icon: Blocks, items: ["Clean Architecture", "CQRS", "Dependency Injection", "SOLID"] },
  { title: "Infrastructure", icon: CloudCog, items: ["Docker", "GitHub Actions", "Azure App Service", "AKS"] },
  { title: "Data", icon: Database, items: ["MSSQL", "Dapper", "EF Core", "SSMS", "Indexing", "Query tuning"] },
  { title: "Testing & contracts", icon: FlaskConical, items: ["xUnit", "Moq", "Integration tests", "Swagger / OpenAPI"] },
  { title: "Observability", icon: Activity, items: ["Serilog", "Application Insights", "Structured logging", "Alerts"] },
];

export const roles = [
  {
    company: "Softech Foundation",
    role: ".NET Developer",
    location: "Kathmandu",
    period: "May 2023 — Present",
    summary: "Own API architecture, data performance, integrations, delivery, and production reliability.",
    bullets: [
      "Lead .NET API design using clean boundaries, predictable contracts, and secure defaults.",
      "Improved critical SQL and Dapper response times by approximately 25–35% through indexing and query tuning.",
      "Built reliable background processing, payment integrations, and idempotent webhook workflows.",
      "Ship and operate tested services on IIS and Azure with automated delivery, structured logging, and alerts.",
    ],
  },
  {
    company: "TeamOne Technologies",
    role: "Junior .NET Developer",
    location: "Lalitpur",
    period: "Aug 2022 — Apr 2023",
    summary: "Delivered secure product features and strengthened automated delivery practices.",
    bullets: [
      "Built ASP.NET Core features and clear API contracts with Angular engineers.",
      "Delivered secure uploads, Azure Storage workflows, and JWT/OAuth2 authorization.",
      "Created GitHub Actions pipelines for automated testing and deployment.",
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
      "Led three insurance applications from system design through production delivery.",
      "Designed role-based access, validation, secure uploads, and dependable third-party integrations.",
      "Automated premium reconciliation and settlement with Hangfire-powered workflows.",
      "Improved release confidence through tests, Docker environments, CI/CD, logging, and runbooks.",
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
      "Engineered an asynchronous ASP.NET Core and SignalR backend for live, concurrent workloads.",
      "Combined SQL Spatial and Redis GEO for low-latency driver discovery and matching.",
      "Built deterministic pricing, automated billing, and reconciliation workflows.",
      "Designed an observable Azure deployment with Docker, AKS, tracing, metrics, caching, and CI/CD.",
    ],
    stack: ["ASP.NET Core", "Kestrel", "SignalR", "SQL Spatial", "Redis GEO", "Hangfire", "AKS", "Serilog"],
  },
];

export const principles = [
  { icon: Braces, title: "Contracts before code", copy: "Clear API boundaries and predictable failure modes keep teams moving safely." },
  { icon: ServerCog, title: "Own production", copy: "Delivery, observability, recovery, and performance are part of the system—not afterthoughts." },
  { icon: ShieldCheck, title: "Reliability by design", copy: "Idempotency, validation, tests, and secure defaults turn edge cases into known behavior." },
];
