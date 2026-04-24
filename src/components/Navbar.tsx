import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certificates", href: "#certificate" },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "linear-gradient(135deg,#667eea,#764ba2)",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px clamp(16px, 5vw, 60px)",
        }}
      >
        {/* Logo */}
        <h2 style={{ margin: 0 }}>
          <a href="#home" className="logo-text" onClick={() => setOpen(false)}>
            Portfolio
          </a>
        </h2>

        {/* Desktop Links */}
        <ul
          className="nav-links"
          style={{
            listStyle: "none",
            display: "flex",
            gap: "30px",
            margin: 0,
            padding: 0,
          }}
        >
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="nav-link" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="menu-btn"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: "5px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: "23px",
                height: "2px",
                background: "white",
                borderRadius: "2px",
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <ul
        className="mobile-menu"
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          margin: 0,
          padding: 0,
          maxHeight: open ? "300px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
          background: "linear-gradient(180deg,#764ba2,#667eea)",
        }}
      >
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              onClick={() => setOpen(false)}
              className="mobile-link"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* STYLES */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        /* LOGO */
        .logo-text {
          color: white;
          text-decoration: none;
          font-weight: 800;
          font-size: 1.4rem;
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          0% {
            text-shadow: 0 0 5px rgba(255,255,255,0.3);
          }
          100% {
            text-shadow: 0 0 15px rgba(255,255,255,0.7);
          }
        }

        /* NAV LINK ANIMATION */
        .nav-link {
          position: relative;
          color: rgba(255,255,255,0.85);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 4px 0;
        }

        /* underline base */
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -3px;
          width: 0%;
          height: 2px;
          background: white;
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        /* hover animation */
        .nav-link:hover::after {
          width: 100%;
        }

        .nav-link:hover {
          color: #fff;
        }

        /* MOBILE */
        .mobile-link {
          display: block;
          padding: 13px 24px;
          color: rgba(255,255,255,0.9);
          text-decoration: none;
          font-size: 0.92rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        @media (max-width: 640px) {
          .nav-links {
            display: none !important;
          }
          .menu-btn {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;