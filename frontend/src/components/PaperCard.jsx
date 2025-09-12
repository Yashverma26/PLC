import React from "react";

const PaperCard = ({ title, description, link }) => {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title fw-semibold">{title}</h5>
        <p className="card-text text-muted">{description}</p>
        <a href={link} className="btn btn-link p-0">Read More →</a>
      </div>
    </div>
  );
};

export default PaperCard;
