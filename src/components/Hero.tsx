import React from "react";
import profile from "../assets/images/profile.png";
import cv from "../assets/docs/laxman-resume.pdf";

const Hero: React.FC = () => {
  const projectLink = import.meta.env.VITE_PROJECT;

  return (
    <header
      className="hero"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "50px",
        padding: "0 60px",
        minHeight: "calc(100vh - 85px)",
        background: "linear-gradient(135deg, #0C2C55 0%, #1a4a7a 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accents */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(255,216,107,0.05)",
          top: "-100px",
          right: "200px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background: "rgba(98,159,173,0.08)",
          bottom: "-60px",
          left: "100px",
          pointerEvents: "none",
        }}
      />

      {/* Left Content */}
      <div
        className="hero-content"
        style={{ flex: 2, position: "relative", zIndex: 1 }}
      >
        <p
          style={{
            fontSize: "14px",
            fontWeight: 600,
            letterSpacing: "3px",
            color: "#629FAD",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          Welcome to my portfolio
        </p>

        <h1 style={{ marginBottom: "12px" }}>
          Hi, I'm <span style={{ color: "#ffd86b" }}>Laxman</span>
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.7)",
            marginBottom: "32px",
            lineHeight: 1.6,
          }}
        >
          Full Stack Developer · React · Java · Python
        </p>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {/* View Projects */}
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#ffd86b",
              background: "#1a4a7a",
              padding: "10px 16px",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            View Projects <i className="fab fa-github"></i>
          </a>

          {/* View CV */}
          <a
            href={cv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#4caf50",
              background: "#1a4a7a",
              padding: "10px 16px",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            View CV <i className="fa-regular fa-file"></i>
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div
        className="animation"
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,216,107,0.15) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <img
          src={profile}
          alt="Profile"
          className="my-img"
          style={{ position: "relative", zIndex: 1 }}
        />
      </div>
    </header>
  );
};

export default Hero;