import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturedPapers from "../components/FeaturedPapers";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturedPapers />
      <Footer />
    </div>
  );
};

export default Home;
