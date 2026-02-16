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
  title: "Jayanth G B | Blockchain DevOps Engineer",
  description:
    "Portfolio of Jayanth G B, a Blockchain DevOps Engineer specializing in scalable Full Node & RPC infrastructure, Kubernetes, Terraform, and multi-cloud systems.",
  keywords: [
    "Blockchain DevOps",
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
      "Building scalable blockchain infrastructure, high-availability RPC systems, and multi-cloud platforms.",
    url: "https://your-vercel-domain.vercel.app",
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
      "Blockchain DevOps Engineer focused on scalable RPC infrastructure, Kubernetes, and multi-cloud systems.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://your-vercel-domain.vercel.app",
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
