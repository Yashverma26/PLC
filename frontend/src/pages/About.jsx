import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <div
        style={{
          flex: 1,
          padding: "40px",
          background: "#ffffff", // Set background to white
          color: "#333",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "20px", color: "#007bff" }}>
          Empowering Research. Enabling Discovery.
        </h1>
        <p style={{ fontSize: "1.2rem", lineHeight: "1.8", maxWidth: "800px", margin: "0 auto" }}>
          This platform serves as a dedicated hub for publishing, discovering, and accessing high-quality research papers contributed by scholars, researchers, and academicians. Managed by{" "}
          <strong>Manav Rachna International Institute of Research and Studies (MRIIRS)</strong>, the platform fosters an open and collaborative academic environment. Our mission is to support innovation, promote transparency in research, and provide seamless access to scholarly work across disciplines.
        </p>
        <ul
          style={{
            marginTop: "2rem",
            paddingLeft: "0",
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <li style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "10px" }}>
            📄 <span>Publish and showcase your research</span>
          </li>
          <li style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "10px" }}>
            🔍 <span>Explore papers across diverse fields</span>
          </li>
          <li style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "10px" }}>
            🏛️ <span>Backed by MRIIRS – NAAC ‘A++’ accredited</span>
          </li>
          <li style={{ fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "10px" }}>
            🌐 <span>Open-access academic collaboration</span>
          </li>
        </ul>
      </div>
      <Footer />
    </div>
  );
};

export default About;