import React from "react";

interface Project {
  title: string;
  description: string;
  link: string;
}

const projects: Project[] = JSON.parse(
  import.meta.env.VITE_PROJECTS || "[]"
);

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      style={{
        background: "#EDEDCE",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#ae0707", marginBottom: "40px" }}>
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "#ffffff",
              borderRadius: "16px",
              padding: "24px 20px 60px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              textAlign: "left",
              position: "relative",
              minHeight: "160px",
              borderTop: "4px solid #ae0707",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.transform = "translateY(-8px)";
              el.style.boxShadow = "0 16px 36px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
            }}
          >
            {/* index number */}
            <span
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                fontSize: "11px",
                fontWeight: 700,
                color: "#bbb",
                letterSpacing: "1px",
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* title */}
            <h3
              style={{
                color: "#000072",
                marginBottom: "10px",
                marginTop: 0,
              }}
            >
              {project.title}
            </h3>

            {/* description */}
            <p
              style={{
                color: "#555",
                fontSize: "13.5px",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {project.description}
            </p>

            {/* link button (FIXED) */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: "absolute",
                bottom: "16px",
                right: "16px",
                width: "36px",
                height: "36px",
                background: "#ae0707",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;