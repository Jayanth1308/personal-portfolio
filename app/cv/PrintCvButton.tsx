"use client";

import { useState } from "react";

type Props = {
  pdfFilename?: string;
  docxFilename?: string;
};

/**
 * Fetches with cache: "no-store" so the browser never reuses an old PDF/DOCX
 * from disk cache (common cause of "still downloading old resume").
 */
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

  return (
    <div className="cv-download-toolbar no-print print:hidden mb-6 flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => downloadFile("/api/cv/pdf", pdfFilename, "pdf")}
        className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:bg-slate-800 hover:text-sky-300 disabled:opacity-50"
      >
        {busy === "pdf" ? "Preparing PDF…" : "Download PDF"}
      </button>
      <button
        type="button"
        disabled={busy !== null}
        onClick={() => downloadFile("/api/cv/docx", docxFilename, "docx")}
        className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:bg-slate-800 hover:text-sky-300 disabled:opacity-50"
      >
        {busy === "docx" ? "Preparing DOCX…" : "Download DOCX"}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:bg-slate-800 hover:text-sky-300"
      >
        Print
      </button>
    </div>
  );
}
