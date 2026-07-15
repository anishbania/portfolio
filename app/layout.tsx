import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.anishbaniya6.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anish Baniya — Software Engineer",
  description: "Software Engineer building dependable APIs, real-time platforms, cloud systems, and AI-enabled products with .NET, SQL Server, and Azure.",
  keywords: ["Anish Baniya", ".NET developer", "backend engineer", "C#", "ASP.NET Core", "SQL Server", "Azure", "Kathmandu"],
  authors: [{ name: "Anish Baniya" }],
  openGraph: {
    title: "Anish Baniya — Software Engineer",
    description: "Backend systems engineered for clarity, scale, and production reliability.",
    type: "website",
    url: siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Anish Baniya, Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Anish Baniya — Software Engineer", description: "Dependable software engineered for clarity, scale, and production reliability.", images: ["/opengraph-image"] },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = { themeColor: "#07100f", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body suppressHydrationWarning>{children}</body></html>;
}
