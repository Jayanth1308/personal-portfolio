import type { Metadata } from "next";
import Navbar from "@/components/portfolio/Navbar";
import RecruiterBar from "@/components/portfolio/RecruiterBar";
import PlayLab from "@/components/play/PlayLab";

export const metadata: Metadata = {
  title: "Play | Jayanth G B",
  description:
    "Add the tools, wire them, and watch the manifest, the Terraform, and the alert check update.",
  alternates: { canonical: "/play" },
};

export default function PlayPage() {
  return (
    <div className="page-bg relative min-h-screen text-foreground">
      <Navbar />
      <RecruiterBar />
      <main className="mx-auto max-w-6xl px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">~/play</p>
        <h1 className="font-heading mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
          Assemble a fleet.
        </h1>
        <p className="mt-4 mb-8 max-w-2xl text-base leading-relaxed text-muted">
          Click a tool onto the canvas, then click Out and In to wire it. The rail says what is missing. The file below is the Kubernetes manifest, the Terraform, or the alert check for the same workload. Nothing here is applied to a cluster.
        </p>
        <PlayLab />
      </main>
    </div>
  );
}
