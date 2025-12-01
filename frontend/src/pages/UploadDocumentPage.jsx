import React, { useState } from "react";
import axios from "axios";

const UploadDocumentPage = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFile = (e) => {
    const pickedFile = e.target.files[0];

    if (pickedFile && pickedFile.type !== "application/pdf") {
      setMessage("Only PDF files allowed!");
      return;
    }

    setFile(pickedFile);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !title) {
      setMessage("Please fill all fields!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", desc);
    formData.append("file", file); // NEW NAME

    try {
      const response = await axios.post("http://localhost:5000/api/documents/upload/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setMessage("Document uploaded successfully!");

      setTitle("");
      setDesc("");
      setFile(null);
    } catch (err) {
      setMessage("Upload Failed!");
      console.log(err);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <div className="card p-4 shadow">
        <h2 className="text-center mb-3">Upload PDF Document</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Document Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Description (optional)</label>
            <textarea
              className="form-control"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3">
            <label>Upload PDF</label>
            <input
              type="file"
              className="form-control"
              accept="application/pdf"
              onChange={handleFile}
              required
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Upload
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadDocumentPage;
