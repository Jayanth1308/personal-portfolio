import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/cv-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cv", "/play"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const work = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/work/${study.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...work];
}
