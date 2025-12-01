import React from "react";

const HeroSection = () => {
  return (
    <section className="text-center py-5 bg-light">
      <div className="container">
        <h2 className="display-5 fw-bold mb-3">PROJECT LIFECYCLE COORDINATION</h2>
        <p className="lead text-muted mb-4">Explore curated research papers on AI, Cybersecurity, IoT, and more.</p>
        <div className="d-flex justify-content-center gap-3">
          <button className="btn btn-primary">
            <a href="/View" style={{ color: "white", textDecoration: "none" }}>Explore Papers</a>
          </button>
          {/* <button className="btn btn-outline-secondary">Submit Research</button> */}
           <button className="btn btn-outline-secondary">
            <a href="/submit" style={{ color: "black",textDecoration:"none" }}>Submit</a>
          </button>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
