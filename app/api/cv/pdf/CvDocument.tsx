import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import {
  CV_CONTACT,
  CV_LOCATION_LINE,
  CV_NAME,
  CV_RESUME_TITLE,
  CORE_COMPETENCIES_RESUME,
  EDUCATION,
  KEY_ACHIEVEMENTS_RESUME,
  PROFESSIONAL_SUMMARY_RESUME,
  TECHNICAL_SKILLS_RESUME,
  WORK_EXPERIENCE_RESUME,
} from "@/lib/cv-content";

Font.registerHyphenationCallback((word) => [word]);

/** Readable one-page layout — ~2 yrs experience should fill one A4 without tiny type. */
const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingHorizontal: 40,
    paddingBottom: 32,
    fontFamily: "Helvetica",
    fontSize: 9.5,
  },
  header: {
    marginBottom: 8,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 3,
    textAlign: "center",
  },
  jobTitle: {
    fontSize: 10.5,
    fontWeight: "bold",
    marginBottom: 3,
    textAlign: "center",
  },
  locationLine: {
    fontSize: 9,
    marginBottom: 6,
    textAlign: "center",
    color: "#333",
  },
  linkRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 2,
  },
  link: {
    color: "#0ea5e9",
    textDecoration: "none",
    fontSize: 8.5,
  },
  linkSeparator: {
    marginHorizontal: 4,
    fontSize: 8.5,
    color: "#666",
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontWeight: "bold",
    marginTop: 7,
    marginBottom: 3,
    textAlign: "left",
  },
  body: {
    marginBottom: 4,
    lineHeight: 1.35,
    textAlign: "left",
    fontSize: 9.5,
  },
  achievementBullet: {
    marginLeft: 12,
    marginBottom: 2,
    lineHeight: 1.3,
    fontSize: 9,
    textAlign: "left",
  },
  bullet: {
    marginLeft: 12,
    marginBottom: 2,
    lineHeight: 1.28,
    textAlign: "left",
    fontSize: 9,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 5,
  },
  company: {
    fontWeight: "bold",
    fontSize: 10,
  },
  date: {
    fontSize: 9,
    color: "#444",
  },
  role: {
    fontSize: 9,
    marginBottom: 2,
    marginTop: 1,
    color: "#333",
  },
  skillsLine: {
    marginBottom: 1.5,
    lineHeight: 1.28,
    fontSize: 9,
    textAlign: "left",
  },
  educationBlock: {
    marginTop: 3,
  },
});

export function CvDocument() {
  return (
    <Document
      title={`${CV_NAME} - Resume`}
      author={CV_NAME}
      subject={`${CV_NAME} — ${CV_RESUME_TITLE}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{CV_NAME}</Text>
          <Text style={styles.jobTitle}>{CV_RESUME_TITLE}</Text>
          <Text style={styles.locationLine}>{CV_LOCATION_LINE}</Text>
          <View style={styles.linkRow}>
            <Link src={CV_CONTACT.linkedin.url} style={styles.link}>
              {CV_CONTACT.linkedin.label}
            </Link>
            <Text style={styles.linkSeparator}>|</Text>
            <Link src={`mailto:${CV_CONTACT.email}`} style={styles.link}>
              {CV_CONTACT.email}
            </Link>
            <Text style={styles.linkSeparator}>|</Text>
            <Link src={CV_CONTACT.portfolio.url} style={styles.link}>
              {CV_CONTACT.portfolio.label}
            </Link>
          </View>
        </View>
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <Text style={styles.body}>{PROFESSIONAL_SUMMARY_RESUME}</Text>
        <Text style={[styles.body, { fontSize: 8.75, marginBottom: 2 }]}>
          <Text style={{ fontWeight: "bold" }}>Core Competencies: </Text>
          {CORE_COMPETENCIES_RESUME}
        </Text>

        <Text style={styles.sectionTitle}>Key Achievements</Text>
        {KEY_ACHIEVEMENTS_RESUME.map((item, i) => (
          <Text key={i} style={styles.achievementBullet}>
            • {item}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Work Experience</Text>
        {WORK_EXPERIENCE_RESUME.map((job, j) => (
          <View key={`${job.dateRange}-${j}`}>
            <View style={styles.jobHeader}>
              <Text style={styles.company}>{job.company}</Text>
              <Text style={styles.date}>{job.dateRange}</Text>
            </View>
            <Text style={styles.role}>{job.role}</Text>
            {job.bullets.map((item, i) => (
              <Text key={i} style={styles.bullet}>
                • {item}
              </Text>
            ))}
          </View>
        ))}

        <Text style={styles.sectionTitle}>Technical Skills</Text>
        {TECHNICAL_SKILLS_RESUME.map((row) => (
          <Text key={row.label} style={styles.skillsLine}>
            <Text style={{ fontWeight: "bold" }}>{row.label}</Text> {row.value}
          </Text>
        ))}

        <View style={styles.educationBlock} wrap={false}>
          <Text style={[styles.sectionTitle, { marginTop: 5 }]}>Education</Text>
          <View style={styles.jobHeader}>
            <Text style={styles.company}>{EDUCATION.school}</Text>
            <Text style={styles.date}>{EDUCATION.dateRange}</Text>
          </View>
          <Text style={[styles.body, { marginBottom: 0 }]}>{EDUCATION.degree}</Text>
        </View>
      </Page>
    </Document>
  );
}
