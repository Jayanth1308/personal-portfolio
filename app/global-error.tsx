"use client";

/** Last-resort boundary when the root layout itself fails. Keep it dependency-free. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#04060d", color: "#e2e8f0", padding: "4rem 1.5rem" }}>
        <h1 style={{ fontSize: "2rem" }}>Something went wrong.</h1>
        <p style={{ color: "#8892a4" }}>Reload the page, or download the resume directly.</p>
        <p style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
          <button type="button" onClick={reset}>Try again</button>
          <a href="/api/cv/pdf" style={{ color: "#00e5ff" }}>Resume (PDF)</a>
        </p>
      </body>
    </html>
  );
}
