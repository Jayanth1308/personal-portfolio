"use client";

import { track } from "@vercel/analytics";
import DownloadResumeButton from "@/components/portfolio/DownloadResumeButton";
import { IconCalendar, IconExternalLink } from "@/components/icons";
import { CV_CONTACT } from "@/lib/cv-content";

export default function RecruiterBar() {
  return (
    <div className="fixed bottom-3 left-1/2 z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 sm:bottom-4">
      <div className="glass-nav flex items-center justify-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
        <DownloadResumeButton
          variant="primary"
          label="Resume"
          className="!px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        />
        <a
          href={CV_CONTACT.calendly.url}
          onClick={() => track("book_call", { from: "bar" })}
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
          className="btn-secondary max-sm:!hidden !px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        >
          LinkedIn
          <IconExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={CV_CONTACT.github.url}
          onClick={() => track("github_open")}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary max-sm:!hidden !px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        >
          GitHub
          <IconExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={`mailto:${CV_CONTACT.email}`}
          className="btn-secondary max-sm:!hidden !px-4 !py-2 text-xs sm:!px-5 sm:text-sm"
        >
          Email
        </a>
      </div>
    </div>
  );
}
