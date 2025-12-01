import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewDocumentsPage = () => {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/uploads/documents/all");
      setDocs(res.data);
    } catch (err) {
      console.error("Error fetching docs:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Uploaded PDFs</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {docs.map((doc, index) => (
          <div key={index} style={{ width: "300px", border: "1px solid #ccc", padding: "10px" }}>
            <h4>{doc.name}</h4>
            <iframe
              src={`http://localhost:5000${doc.url}`}
              width="100%"
              height="400px"
              title={doc.name}
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewDocumentsPage;
