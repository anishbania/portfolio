import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.anishbaniya6.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anish Baniya — Senior .NET Backend Engineer",
  description: "Senior .NET Backend Engineer building secure APIs, real-time infrastructure, high-performance SQL paths, and production-ready cloud systems.",
  keywords: ["Anish Baniya", ".NET developer", "backend engineer", "C#", "ASP.NET Core", "SQL Server", "Azure", "Kathmandu"],
  authors: [{ name: "Anish Baniya" }],
  openGraph: {
    title: "Anish Baniya — Senior .NET Backend Engineer",
    description: "Backend systems engineered for clarity, scale, and production reliability.",
    type: "website",
    url: siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Anish Baniya, Senior .NET Backend Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Anish Baniya — Senior .NET Backend Engineer", description: "Backend systems engineered for clarity, scale, and production reliability.", images: ["/opengraph-image"] },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = { themeColor: "#07100f", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body suppressHydrationWarning>{children}</body></html>;
}
