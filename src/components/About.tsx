import React, { useState, useEffect, useRef } from "react";

const About: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        #about * { box-sizing: border-box; }

        .about-fade {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .about-fade.visible { opacity: 1; transform: translateY(0); }
        .about-fade.d1 { transition-delay: 0.1s; }
        .about-fade.d2 { transition-delay: 0.25s; }
        .about-fade.d3 { transition-delay: 0.4s; }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
        }

        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.05); }
        }

        .avatar-wrap { animation: floatY 5s ease-in-out infinite; }
        .ring-spin  { animation: spin-slow 18s linear infinite; }
        .ring-pulse { animation: pulse-ring 3s ease-in-out infinite; }

        /* ── Responsive grid ── */
        .about-grid {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 60px;
          align-items: center;
        }

        /* Tablet: ≤ 768px */
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          .about-grid .about-text {
            text-align: center;
          }
          .about-avatar-col {
            justify-content: center;
          }
        }

        /* Mobile: ≤ 480px */
        @media (max-width: 480px) {
          #about {
            padding: 64px 16px !important;
          }
          .about-grid {
            gap: 32px;
          }
          .about-avatar-size {
            width: 160px !important;
            height: 160px !important;
            font-size: 56px !important;
          }
          .about-avatar-col > div {
            width: 160px !important;
            height: 160px !important;
          }
        }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        style={{
          position: "relative",
          padding: "100px 24px",
          background: "#1c4a56",
          color: "#abcabc",
          overflow: "hidden",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Ambient orbs */}
        <div className="orb" style={{ width: 360, height: 360, background: "rgba(15,157,107,0.11)", top: -80, left: -100 }} />
        <div className="orb" style={{ width: 280, height: 280, background: "rgba(41,99,116,0.22)", bottom: -60, right: -60 }} />

        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(171,202,188,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(171,202,188,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }} />

        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div className="about-grid">

            {/* Avatar */}
            <div
              className={`about-fade d1 about-avatar-col${visible ? " visible" : ""}`}
              style={{ display: "flex", justifyContent: "center" }}
            >
              <div style={{ position: "relative", width: 200, height: 200 }}>
                <div className="ring-spin" style={{
                  position: "absolute", inset: -16,
                  borderRadius: "50%",
                  border: "1.5px dashed rgba(171,202,188,0.28)",
                }} />
                <div className="ring-pulse" style={{
                  position: "absolute", inset: -6,
                  borderRadius: "50%",
                  border: "1px solid rgba(171,202,188,0.14)",
                }} />
                <div
                  className="avatar-wrap about-avatar-size"
                  style={{
                    width: 200, height: 200, borderRadius: "50%",
                    background: "linear-gradient(135deg, #296374 0%, #1a4a5a 100%)",
                    border: "2.5px solid rgba(171,202,188,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "72px", position: "relative", zIndex: 1,
                  }}
                >
                  👨‍💻
                </div>
                <div style={{
                  position: "absolute", bottom: 8, right: -16, zIndex: 2,
                  background: "#0f9d6b", color: "#fff",
                  fontSize: "11px", fontWeight: 500, letterSpacing: "0.4px",
                  padding: "5px 11px", borderRadius: "999px",
                  boxShadow: "0 4px 14px rgba(15,157,107,0.35)",
                }}>
                  ✦ Available
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="about-text" style={{ textAlign: "left" }}>
              <div className={`about-fade d1${visible ? " visible" : ""}`} style={{ marginBottom: 12 }}>
                <span style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "2.5px", textTransform: "uppercase", color: "#5ecba1" }}>
                  ✦ About Me
                </span>
              </div>

              <h2
                className={`about-fade d2${visible ? " visible" : ""}`}
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "clamp(28px, 3.5vw, 44px)",
                  fontWeight: 400, color: "#d4ebe0",
                  lineHeight: 1.2, margin: "0 0 20px",
                  letterSpacing: "-0.3px",
                }}
              >
                Crafting digital <em style={{ color: "#5ecba1" }}>experiences</em> that matter
              </h2>

              <p
                className={`about-fade d3${visible ? " visible" : ""}`}
                style={{ fontSize: "16px", lineHeight: 1.85, color: "#8bb5a8", margin: 0, fontWeight: 300 }}
              >
                I'm a passionate{" "}
                <span style={{ color: "#abcabc", fontWeight: 500 }}>Full Stack Developer</span>{" "}
                specializing in building modern, scalable web applications with clean UI
                and optimized backend systems. I care deeply about performance,
                accessibility, and the details that make great software feel effortless.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;