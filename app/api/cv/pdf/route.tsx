import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { DOWNLOAD_FILENAMES } from "@/lib/cv-content";
import { CvDocument } from "./CvDocument";

/** Never serve a cached PDF — must match latest lib/cv-content.ts */
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

const NO_CACHE = {
  "Cache-Control":
    "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
} as const;

export async function GET() {
  const element = <CvDocument />;

  try {
    const buffer = await renderToBuffer(element);
    const body = new Uint8Array(buffer);
    const filename = DOWNLOAD_FILENAMES.pdf;

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        ...NO_CACHE,
      },
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
