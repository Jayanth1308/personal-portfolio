"use client";

import { useState } from "react";
import { IconDownload, IconPrint } from "@/components/icons";

type Props = {
  pdfFilename?: string;
  docxFilename?: string;
};

export function PrintCvButton({
  pdfFilename = "Jayanth-GB-Resume.pdf",
  docxFilename = "Jayanth-GB-Resume.docx",
}: Props) {
  const [busy, setBusy] = useState<null | "pdf" | "docx">(null);

  async function downloadFile(path: string, filename: string, kind: "pdf" | "docx") {
    setBusy(kind);
    try {
      const res = await fetch(path, { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`Download failed (${res.status})`);
      }
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    } catch (e) {
      console.error(e);
      window.alert(
        "Could not download the file. Try a hard refresh (Cmd+Shift+R) or open /cv in a private window.",
      );
    } finally {
      setBusy(null);
    }
  }

  const btnClass =
    "inline-flex cursor-pointer items-center gap-2 rounded-lg border border-card-border bg-card px-4 py-2 text-sm font-medium text-heading transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="cv-download-toolbar no-print print:hidden flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => downloadFile("/api/cv/pdf", pdfFilename, "pdf")}
        className={btnClass}
      >
        <IconDownload className="h-4 w-4" />
        {busy === "pdf" ? "Preparing PDF…" : "Download PDF"}
      </button>
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => downloadFile("/api/cv/docx", docxFilename, "docx")}
        className={btnClass}
      >
        <IconDownload className="h-4 w-4" />
        {busy === "docx" ? "Preparing DOCX…" : "Download DOCX"}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className={btnClass}
      >
        <IconPrint className="h-4 w-4" />
        Print
      </button>
    </div>
  );
}
