import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Footer from "./Footer";
import Certificate from "./Certificate";
import "../App.css";

const Page: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScrollPercent((scrollTop / scrollHeight) * 100);
      setShowBtn(scrollTop > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Progress bar */}
      <div
        style={{
          width: `${scrollPercent}%`,
          height: "4px",
          position: "fixed",
          top: "80px",
          left: 0,
          zIndex: 9999,
          background: "linear-gradient(90deg, #ae0707, #629FAD)",
          transition: "width 0.1s ease",
        }}
      />

      <Navbar />

      {/* ✅ FIXED SECTIONS */}
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="certificate">
        <Certificate />
      </section>

      <Footer />

      {/* Scroll to top */}
      {showBtn && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "#ae0707",
            color: "white",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 14px rgba(174,7,7,0.4)",
          }}
        >
          ↑
        </button>
      )}
    </>
  );
};

export default Page;