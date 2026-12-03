"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import { IconDownload } from "@/components/icons";
import { DOWNLOAD_FILENAMES } from "@/lib/cv-content";

type Props = {
  className?: string;
  variant?: "primary" | "secondary";
  label?: string;
  busyLabel?: string;
};

export default function DownloadResumeButton({
  className = "",
  variant = "secondary",
  label = "Download Resume",
  busyLabel = "Preparing…",
}: Props) {
  const [busy, setBusy] = useState(false);

  async function handleDownload() {
    setBusy(true);
    track("resume_download", { format: "pdf", label });
    try {
      const res = await fetch("/api/cv/pdf", { cache: "no-store" });
      if (!res.ok) throw new Error(`Download failed (${res.status})`);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = DOWNLOAD_FILENAMES.pdf;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    } catch (e) {
      console.error(e);
      window.alert(
        "Could not download the resume. Try again or visit /cv to download manually.",
      );
    } finally {
      setBusy(false);
    }
  }

  const baseClass =
    variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <button
      type="button"
      disabled={busy}
      onClick={handleDownload}
      className={`${baseClass} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      <IconDownload className="h-4 w-4" />
      {busy ? busyLabel : label}
    </button>
  );
}
