import React, { useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import axios from "axios";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/contact/submit", form);
      alert(res.data.message);

      // clear form
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      alert("Failed to send message!");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ flex: 1 }} className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow p-4">
              <h2 className="text-center mb-4">Contact Us</h2>
              <p className="text-center">For any queries regarding research paper submission, please reach out to us.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-control"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="4" 
                    placeholder="Write your message"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100">Submit</button>
              </form>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
