"use client";

export function PrintCvButton() {
  return (
    <div className="cv-download-toolbar no-print print:hidden mb-6 flex flex-wrap items-center gap-2">
      <a
        href="/api/cv/pdf"
        download="Jayanth-GB-Resume.pdf"
        className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:bg-slate-800 hover:text-sky-300 no-underline"
      >
        Download PDF
      </a>
      <a
        href="/api/cv/docx"
        download="Jayanth-GB-Resume.docx"
        className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-500 hover:bg-slate-800 hover:text-sky-300 no-underline"
      >
        Download DOCX
      </a>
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
