import React, { useState } from "react";

// images
import job from "../assets/images/certificate/job.jpg";
import course1 from "../assets/images/certificate/course1.jpg";
import course2 from "../assets/images/certificate/course2.jpg";
import course3 from "../assets/images/certificate/course3.jpg";
import karate1 from "../assets/images/certificate/karate1.jpg";
import karate2 from "../assets/images/certificate/karate2.jpg";

type CertificateItem = {
  title: string;
  image: string;
  type: "portrait" | "landscape";
};

const Certificate: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  const jobCertificates: CertificateItem[] = [
    { title: "Job Experience", image: job, type: "portrait" },
  ];

  const courseCertificates: CertificateItem[] = [
    { title: "Course Certificate 1", image: course1, type: "landscape" },
    { title: "Course Certificate 2", image: course2, type: "landscape" },
    { title: "Course Certificate 3", image: course3, type: "landscape" },
  ];

  const karateCertificates: CertificateItem[] = [
    { title: "Karate Certificate 1", image: karate1, type: "landscape" },
    { title: "Karate Certificate 2", image: karate2, type: "landscape" },
  ];

  const sectionMeta: Record<string, { emoji: string; color: string; bg: string }> = {
    "Job Experience": { emoji: "💼", color: "#1a6ef5", bg: "#eef3ff" },
    "Course Certificates": { emoji: "🎓", color: "#0f9d6b", bg: "#edfaf4" },
    "Karate Certificates": { emoji: "🥋", color: "#d94a1e", bg: "#fff1ee" },
  };

  const renderSection = (title: string, data: CertificateItem[]) => {
    const meta = sectionMeta[title];
    const isPortraitOnly = data.every((c) => c.type === "portrait");

    return (
      <div style={styles.section}>
        {/* Section Header */}
        <div style={styles.sectionHeader}>
          <div style={{ ...styles.sectionBadge, backgroundColor: meta.bg, color: meta.color }}>
            <span style={{ fontSize: "18px" }}>{meta.emoji}</span>
            <span style={styles.sectionBadgeText}>{title}</span>
          </div>
          <div style={{ ...styles.sectionLine, backgroundColor: meta.color + "30" }} />
        </div>

        {/* Grid */}
        <div
          style={{
            ...styles.grid,
            gridTemplateColumns: isPortraitOnly
              ? "repeat(auto-fit, minmax(220px, 280px))"
              : "repeat(auto-fit, minmax(280px, 1fr))",
            justifyContent: isPortraitOnly ? "center" : "stretch",
          }}
        >
          {data.map((cert, index) => {
            const key = `${title}-${index}`;
            const isHovered = hoveredIndex === key;

            return (
              <div
                key={index}
                style={{
                  ...styles.card,
                  transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? "0 16px 40px rgba(0,0,0,0.14)"
                    : "0 2px 12px rgba(0,0,0,0.07)",
                }}
                onMouseEnter={() => setHoveredIndex(key)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image wrapper */}
                <div
                  style={{
                    ...styles.imageWrapper,
                    height: cert.type === "portrait" ? "340px" : "200px",
                  }}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    style={{
                      ...styles.image,
                      transform: isHovered ? "scale(1.04)" : "scale(1)",
                      objectPosition: cert.type === "portrait" ? "top center" : "center",
                    }}
                  />
                  {/* Type badge */}
                  <span style={{ ...styles.typeBadge, backgroundColor: meta.color }}>
                    {cert.type === "portrait" ? "Document" : "Certificate"}
                  </span>
                </div>

                {/* Card footer */}
                <div style={styles.cardFooter}>
                  <div style={{ ...styles.accentLine, backgroundColor: meta.color }} />
                  <p style={styles.cardTitle}>{cert.title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <div style={styles.header}>
        <h2 style={styles.mainTitle}>My Certificates</h2>
        <p style={styles.subtitle}>A collection of achievements and qualifications</p>
        <div style={styles.titleUnderline} />
      </div>

      {renderSection("Job Experience", jobCertificates)}
      {renderSection("Course Certificates", courseCertificates)}
      {renderSection("Karate Certificates", karateCertificates)}
    </div>
  );
};

export default Certificate;

// ================= STYLES =================
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "48px 24px 64px",
    maxWidth: "1100px",
    margin: "0 auto",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },

  // ── Header ──
  header: {
    textAlign: "center",
    marginBottom: "60px",
  },
  mainTitle: {
    fontSize: "36px",
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 8px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#6b7280",
    margin: "0 0 16px",
  },
  titleUnderline: {
    width: "48px",
    height: "3px",
    borderRadius: "2px",
    background: "linear-gradient(90deg, #1a6ef5, #0f9d6b)",
    margin: "0 auto",
  },

  // ── Section ──
  section: {
    marginTop: "56px",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "28px",
  },
  sectionBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 16px",
    borderRadius: "999px",
    flexShrink: 0,
  },
  sectionBadgeText: {
    fontSize: "15px",
    fontWeight: 600,
    letterSpacing: "0.1px",
  },
  sectionLine: {
    flex: 1,
    height: "1.5px",
    borderRadius: "2px",
  },

  // ── Grid ──
  grid: {
    display: "grid",
    gap: "24px",
  },

  // ── Card ──
  card: {
    borderRadius: "16px",
    background: "#ffffff",
    border: "1px solid #f0f0f0",
    overflow: "hidden",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  },

  // ── Image ──
  imageWrapper: {
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#f9fafb",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.4s ease",
    pointerEvents: "none", // ⚠️ disables clicks too
  },
  typeBadge: {
    position: "absolute",
    top: "12px",
    right: "12px",
    color: "#fff",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.6px",
    textTransform: "uppercase",
    padding: "4px 10px",
    borderRadius: "6px",
  },

  // ── Card Footer ──
  cardFooter: {
    padding: "14px 16px 16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  accentLine: {
    width: "3px",
    height: "18px",
    borderRadius: "2px",
    flexShrink: 0,
  },
  cardTitle: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 600,
    color: "#1f2937",
    letterSpacing: "0.1px",
  },
};