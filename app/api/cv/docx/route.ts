import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  ExternalHyperlink,
  AlignmentType,
  TabStopType,
  TabStopPosition,
} from "docx";
import { NextResponse } from "next/server";
import {
  CV_CONTACT,
  CV_LOCATION_LINE,
  CV_NAME,
  CV_RESUME_TITLE,
  CORE_COMPETENCIES_RESUME,
  DOWNLOAD_FILENAMES,
  EDUCATION,
  KEY_ACHIEVEMENTS_RESUME,
  PROFESSIONAL_SUMMARY_RESUME,
  TECHNICAL_SKILLS_RESUME,
  WORK_EXPERIENCE_RESUME,
} from "@/lib/cv-content";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

/** 0.75" page margins (1080 twips) — slightly more line width vs 1", helps skills/education fit cleanly */
const PAGE_MARGIN_TWIPS = 1080;

const NO_CACHE = {
  "Cache-Control":
    "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
} as const;

export async function GET() {
  const headerChildren: Paragraph[] = [
    new Paragraph({
      text: CV_NAME,
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 140 },
    }),
    new Paragraph({
      text: CV_RESUME_TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
    }),
    new Paragraph({
      text: CV_LOCATION_LINE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
    }),
    new Paragraph({
      children: [
        new ExternalHyperlink({
          children: [
            new TextRun({
              text: CV_CONTACT.linkedin.label,
              style: "Hyperlink",
            }),
          ],
          link: CV_CONTACT.linkedin.url,
        }),
        new TextRun({ text: "  |  " }),
        new ExternalHyperlink({
          children: [
            new TextRun({
              text: CV_CONTACT.email,
              style: "Hyperlink",
            }),
          ],
          link: `mailto:${CV_CONTACT.email}`,
        }),
        new TextRun({ text: "  |  " }),
        new ExternalHyperlink({
          children: [
            new TextRun({
              text: CV_CONTACT.portfolio.label,
              style: "Hyperlink",
            }),
          ],
          link: CV_CONTACT.portfolio.url,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 360 },
    }),
  ];

  const summaryChildren: Paragraph[] = [
    new Paragraph({
      text: "Professional Summary",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { before: 280, after: 140 },
    }),
    new Paragraph({
      children: [new TextRun({ text: PROFESSIONAL_SUMMARY_RESUME })],
      alignment: AlignmentType.LEFT,
      spacing: { after: 160 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Core Competencies: ", bold: true }),
        new TextRun({ text: CORE_COMPETENCIES_RESUME }),
      ],
      alignment: AlignmentType.LEFT,
      spacing: { after: 240 },
    }),
  ];

  const achievementChildren: Paragraph[] = [
    new Paragraph({
      text: "Key Achievements",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { before: 280, after: 140 },
    }),
    ...KEY_ACHIEVEMENTS_RESUME.map(
      (line, i) =>
        new Paragraph({
          text: line,
          bullet: { level: 0 },
          spacing: { after: i === KEY_ACHIEVEMENTS_RESUME.length - 1 ? 200 : 60 },
        }),
    ),
  ];

  const workChildren: Paragraph[] = [
    new Paragraph({
      text: "Work Experience",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { before: 280, after: 140 },
    }),
  ];

  for (const job of WORK_EXPERIENCE_RESUME) {
    workChildren.push(
      new Paragraph({
        children: [
          new TextRun({ text: job.company, bold: true }),
          new TextRun({ text: `\t${job.dateRange}` }),
        ],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        alignment: AlignmentType.LEFT,
        spacing: { after: 80 },
      }),
      new Paragraph({
        text: job.role,
        alignment: AlignmentType.LEFT,
        spacing: { after: 120 },
      }),
    );
    job.bullets.forEach((bullet, bi) => {
      const isLast = bi === job.bullets.length - 1;
      workChildren.push(
        new Paragraph({
          text: bullet,
          bullet: { level: 0 },
          spacing: { after: isLast ? 200 : 60 },
        }),
      );
    });
  }

  const skillsChildren: Paragraph[] = [
    new Paragraph({
      text: "Technical Skills",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { before: 280, after: 140 },
    }),
    ...TECHNICAL_SKILLS_RESUME.map(
      (row) =>
        new Paragraph({
          children: [
            new TextRun({ text: row.label, bold: true }),
            new TextRun({ text: ` ${row.value}` }),
          ],
          alignment: AlignmentType.LEFT,
          spacing: { after: 80 },
        }),
    ),
    new Paragraph({ text: "", spacing: { after: 160 } }),
  ];

  const educationChildren: Paragraph[] = [
    new Paragraph({
      text: "Education",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      spacing: { before: 280, after: 140 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: EDUCATION.school, bold: true }),
        new TextRun({ text: `\t${EDUCATION.dateRange}` }),
      ],
      tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
      alignment: AlignmentType.LEFT,
      spacing: { after: 80 },
    }),
    new Paragraph({
      text: EDUCATION.degree,
      alignment: AlignmentType.LEFT,
      spacing: { after: 240 },
    }),
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: PAGE_MARGIN_TWIPS,
              right: PAGE_MARGIN_TWIPS,
              bottom: PAGE_MARGIN_TWIPS,
              left: PAGE_MARGIN_TWIPS,
            },
          },
        },
        children: [
          ...headerChildren,
          ...summaryChildren,
          ...achievementChildren,
          ...workChildren,
          ...skillsChildren,
          ...educationChildren,
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const body = new Uint8Array(buffer);
  const filename = DOWNLOAD_FILENAMES.docx;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${filename}"`,
      ...NO_CACHE,
    },
  });
}
