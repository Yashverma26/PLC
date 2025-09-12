import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Papers = () => {
    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Navbar />
            <div style={{flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center", // Centers horizontally
                    padding: "20px", }}>
                <h1>Papers</h1>
                <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
                    {/* Card for Explore Papers */}
                    <div
                        style={{
                            flex: 1,
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            padding: "16px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Explore Papers</h2>
                        <p>Browse through a curated list of research papers on various topics.</p>
                        <a
                            href="/papers"
                            style={{
                                display: "inline-block",
                                marginTop: "10px",
                                padding: "10px 15px",
                                backgroundColor: "#007bff",
                                color: "#fff",
                                textDecoration: "none",
                                borderRadius: "5px",
                            }}
                        >
                            Explore Now
                        </a>
                    </div>

                    {/* Card for Submit Papers */}
                    <div
                        style={{
                            flex: 1,
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            padding: "16px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Submit Papers</h2>
                        <p>Contribute your research papers to our growing repository.</p>
                        <a
                            href="/submit"
                            style={{
                                display: "inline-block",
                                marginTop: "10px",
                                padding: "10px 15px",
                                backgroundColor: "#007bff",
                                color: "#fff",
                                textDecoration: "none",
                                borderRadius: "5px",
                            }}
                        >
                            Submit Now
                        </a>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Papers;