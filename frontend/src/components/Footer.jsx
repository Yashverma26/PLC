import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light py-4 mt-5 text-center border-top">
      <p className="text-muted mb-0 small">
        © {currentYear} Manav Rachna International Institute of Research and Studies. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;