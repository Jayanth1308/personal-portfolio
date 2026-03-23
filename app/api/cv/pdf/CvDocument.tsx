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
  CV_JOB_TITLE,
  CV_LOCATION_LINE,
  CV_NAME,
  CORE_COMPETENCIES,
  EDUCATION,
  KEY_ACHIEVEMENTS,
  PROFESSIONAL_SUMMARY,
  TECHNICAL_SKILLS,
  WORK_EXPERIENCE,
} from "@/lib/cv-content";

Font.registerHyphenationCallback((word) => [word]);

/** ~0.5" sides (36pt), slightly tighter than 0.75" — keeps Education on page 1 with trimmed skills. */
const styles = StyleSheet.create({
  page: {
    paddingTop: 26,
    paddingHorizontal: 32,
    paddingBottom: 22,
    fontFamily: "Helvetica",
    fontSize: 8,
  },
  header: {
    marginBottom: 6,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 2,
    textAlign: "center",
  },
  jobTitle: {
    fontSize: 9.5,
    fontWeight: "bold",
    marginBottom: 2,
    textAlign: "center",
  },
  locationLine: {
    fontSize: 7.5,
    marginBottom: 5,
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
    fontSize: 7.5,
  },
  linkSeparator: {
    marginHorizontal: 4,
    fontSize: 7.5,
    color: "#666",
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 2,
    textAlign: "left",
  },
  body: {
    marginBottom: 3,
    lineHeight: 1.22,
    textAlign: "left",
    fontSize: 8,
  },
  achievementBullet: {
    marginLeft: 10,
    marginBottom: 1,
    lineHeight: 1.18,
    fontSize: 7.5,
    textAlign: "left",
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 1,
    lineHeight: 1.16,
    textAlign: "left",
    fontSize: 7.5,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 4,
  },
  company: {
    fontWeight: "bold",
    fontSize: 9,
  },
  date: {
    fontSize: 7.5,
    color: "#444",
  },
  role: {
    fontSize: 7.5,
    marginBottom: 2,
    marginTop: 1,
    color: "#333",
  },
  skillsLine: {
    marginBottom: 0.75,
    lineHeight: 1.14,
    fontSize: 7.5,
    textAlign: "left",
  },
  /** Keeps school + degree + date together so Education is not split across pages */
  educationBlock: {
    marginTop: 2,
  },
});

export function CvDocument() {
  return (
    <Document
      title={`${CV_NAME} - Resume`}
      author={CV_NAME}
      subject={`${CV_NAME} — ${CV_JOB_TITLE}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{CV_NAME}</Text>
          <Text style={styles.jobTitle}>{CV_JOB_TITLE}</Text>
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
        <Text style={styles.body}>{PROFESSIONAL_SUMMARY}</Text>
        <Text style={[styles.body, { fontSize: 7.25, marginBottom: 2 }]}>
          <Text style={{ fontWeight: "bold" }}>Core Competencies: </Text>
          {CORE_COMPETENCIES}
        </Text>

        <Text style={styles.sectionTitle}>Key Achievements</Text>
        {KEY_ACHIEVEMENTS.map((item, i) => (
          <Text key={i} style={styles.achievementBullet}>
            • {item}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Work Experience</Text>
        {WORK_EXPERIENCE.map((job, j) => (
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
        {TECHNICAL_SKILLS.map((row) => (
          <Text key={row.label} style={styles.skillsLine}>
            <Text style={{ fontWeight: "bold" }}>{row.label}</Text> {row.value}
          </Text>
        ))}

        <View style={styles.educationBlock} wrap={false}>
          <Text style={[styles.sectionTitle, { marginTop: 4 }]}>Education</Text>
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
