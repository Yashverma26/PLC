import React from "react";
import PaperCard from "./PaperCard";

const FeaturedPapers = () => {
  const papers = [
    {
      title: "AI in Healthcare",
      description: "A review on applications of AI in modern healthcare systems.",
      link: "#",
    },
    {
      title: "Blockchain Security Protocols",
      description: "Exploring the latest security mechanisms in blockchain architecture.",
      link: "#",
    },
    {
      title: "IoT and Smart Cities",
      description: "Impact of IoT integration in developing smart city infrastructure.",
      link: "#",
    },
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container">
        <h3 className="text-center mb-4 fw-bold">Latest Papers</h3>
        <div className="row g-4">
          {papers.map((paper, index) => (
            <div className="col-sm-12 col-md-6 col-lg-4" key={index}>
              <PaperCard {...paper} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPapers;
