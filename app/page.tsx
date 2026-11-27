import type { Metadata } from "next";
import {
  CV_CONTACT,
  CV_JOB_TITLE,
  CV_NAME,
  CV_RESUME_TITLE,
  LINKEDIN_HEADLINE,
} from "@/lib/cv-content";
import ImpactSection from "@/components/portfolio/ImpactSection";
import OpsOverview from "@/components/dashboard/OpsOverview";
import SkillGrid from "@/components/dashboard/SkillGrid";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import NowSection from "@/components/portfolio/NowSection";
import SummarySection from "@/components/portfolio/SummarySection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import SystemsSection from "@/components/portfolio/SystemsSection";
import EducationSection from "@/components/portfolio/EducationSection";
import BlogSection from "@/components/portfolio/BlogSection";
import CvSection from "@/components/portfolio/CvSection";
import ContactSection from "@/components/portfolio/ContactSection";
import RecruiterBar from "@/components/portfolio/RecruiterBar";

export const metadata: Metadata = {
  title: `${CV_NAME} | ${CV_RESUME_TITLE}`,
  description: `${LINKEDIN_HEADLINE}. Production DevOps/SRE with blockchain infra background. Download resume or view experience.`,
  openGraph: {
    title: `${CV_NAME} | DevOps / SRE`,
    description: LINKEDIN_HEADLINE,
    url: CV_CONTACT.portfolio.url,
    siteName: `${CV_NAME} — Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${CV_NAME} | DevOps / SRE`,
    description: LINKEDIN_HEADLINE,
  },
  alternates: {
    canonical: CV_CONTACT.portfolio.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: CV_NAME,
  jobTitle: CV_JOB_TITLE,
  description: LINKEDIN_HEADLINE,
  email: CV_CONTACT.email,
  telephone: CV_CONTACT.phone,
  url: CV_CONTACT.portfolio.url,
  sameAs: [CV_CONTACT.linkedin.url, CV_CONTACT.medium.url],
};

export default function Home() {
  return (
    <div className="page-bg relative min-h-screen text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <RecruiterBar />

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32">
        <Hero />
        <NowSection />
        <ImpactSection />
        <ExperienceSection />
        <SystemsSection />
        <SummarySection />
        <SkillGrid />
        <OpsOverview />
        <EducationSection />
        <BlogSection />
        <CvSection />
        <ContactSection />
      </main>
    </div>
  );
}
