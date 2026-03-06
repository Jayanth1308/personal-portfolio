import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jayanth G B | DevOps / SRE (Blockchain Infrastructure)",
  description:
    "DevOps / Site Reliability Engineer specializing in blockchain infrastructure, RPC endpoints, multi-cloud automation (GCP & DigitalOcean), Kubernetes workloads, observability, and FinOps optimization.",
  keywords: [
    "DevOps / SRE",
    "DevOps Engineer",
    "Blockchain Infrastructure",
    "RPC Nodes",
    "Validators",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "GCP",
    "DigitalOcean",
    "Multi-cloud",
    "FinOps",
    "Monitoring",
    "Grafana",
  ],
  creator: "Jayanth G B",
  openGraph: {
    title: "Jayanth G B | Blockchain DevOps Engineer",
    description:
      "Blockchain DevOps Engineer specializing in RPC infrastructure, multi-cloud automation (GCP & DigitalOcean), Kubernetes workloads, monitoring systems, and FinOps optimization.",
    url: "https://jayanthgb.vercel.app",
    siteName: "Jayanth G B Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jayanth G B - Blockchain DevOps Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayanth G B | Blockchain DevOps Engineer",
    description:
      "Blockchain DevOps Engineer specializing in RPC infrastructure, multi-cloud automation (GCP & DigitalOcean), Kubernetes workloads, monitoring systems, and FinOps optimization.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://jayanthgb.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
