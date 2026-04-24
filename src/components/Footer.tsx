import React from "react";

const Footer: React.FC = () => {
  const email = import.meta.env.VITE_EMAIL;
  const github = import.meta.env.VITE_GITHUB;
  const linkedin = import.meta.env.VITE_LINKEDIN;

  return (
    <footer
      style={{
        background: "#1a1a2e",
        padding: "30px 40px",
        color: "#aaa",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <p style={{ margin: 0, fontSize: "14px", color: "#888" }}>
          © {new Date().getFullYear()} Laxman. All rights reserved.
        </p>

        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          
          {/* EMAIL */}
          <a
            href={`mailto:${email}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Email"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#2a2a3e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#aaa",
              fontSize: "16px",
              textDecoration: "none",
              transition: "background 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ae0707";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2a2a3e";
              e.currentTarget.style.color = "#aaa";
            }}
          >
            <i className="fas fa-envelope"></i>
          </a>

          {/* GITHUB */}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#2a2a3e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#aaa",
              fontSize: "16px",
              textDecoration: "none",
              transition: "background 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ae0707";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2a2a3e";
              e.currentTarget.style.color = "#aaa";
            }}
          >
            <i className="fab fa-github"></i>
          </a>

          {/* LINKEDIN */}
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#2a2a3e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#aaa",
              fontSize: "16px",
              textDecoration: "none",
              transition: "background 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ae0707";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2a2a3e";
              e.currentTarget.style.color = "#aaa";
            }}
          >
            <i className="fab fa-linkedin"></i>
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;