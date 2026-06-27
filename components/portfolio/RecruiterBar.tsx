"use client";

import DownloadResumeButton from "@/components/portfolio/DownloadResumeButton";
import { IconCalendar, IconExternalLink } from "@/components/icons";
import { CV_CONTACT } from "@/lib/cv-content";

export default function RecruiterBar() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl lg:left-1/2 lg:right-auto lg:w-full lg:-translate-x-1/2">
      <div className="glass-nav flex flex-wrap items-center justify-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
        <DownloadResumeButton
          variant="primary"
          label="Resume"
          className="!px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        />
        <a
          href={CV_CONTACT.calendly.url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary !px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        >
          <IconCalendar className="h-3.5 w-3.5" />
          Book call
        </a>
        <a
          href={CV_CONTACT.linkedin.url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary !px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        >
          LinkedIn
          <IconExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={`mailto:${CV_CONTACT.email}`}
          className="btn-secondary hidden !px-4 !py-2 text-xs sm:inline-flex sm:!px-5 sm:text-sm"
        >
          Email
        </a>
      </div>
    </div>
  );
}
