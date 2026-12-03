import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { DOWNLOAD_FILENAMES } from "@/lib/cv-content";
import { CvDocument } from "./CvDocument";

/** Built once per deployment: content only changes when lib/cv-content.ts is redeployed. */
export const dynamic = "force-static";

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
