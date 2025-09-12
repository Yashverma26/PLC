// SubmitForm.jsx (React Component)
import React, { useState } from "react";
import axios from "axios";

const SubmitForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return alert("Please upload a file");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/api/submit", formData);
      console.log(res.data);
      setSuccess(true);
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  return (
    <div className="container py-5">
      <h2>Submit Research Paper</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input type="text" className="form-control" value={title}
            onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" value={description}
            onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Upload PDF</label>
          <input type="file" className="form-control" accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])} required />
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
      {success && <div className="alert alert-success mt-3">Research paper submitted!</div>}
    </div>
  );
};

export default SubmitForm;
