import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add login logic here
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  const handleGoogleLogin = () => {
  window.location.href =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    "client_id=YOUR_GOOGLE_CLIENT_ID" +
    "&redirect_uri=YOUR_REDIRECT_URI" +
    "&response_type=token" +
    "&scope=email%20profile";
};

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f8f9fa"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "32px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "350px"
        }}
      >
        <h2 style={{ marginBottom: "24px", color: "#007bff", textAlign: "center" }}>Login</h2>
        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: "6px" }}>Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="password" style={{ display: "block", marginBottom: "6px" }}>Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "12px"
          }}
        >
          Login
        </button>
        <br />
        <div style={{ textAlign: "center", marginBottom: "12px", color: "#000000ff", fontSize: "20px" }}>or</div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "#fff",
            color: "#444",
            border: "1px solid #ccc",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px"
          }}
        >
          <img
            src="https://d2fu26z06co0bq.cloudfront.net/images/googleLogo/vector/Google__G__Logo.svg"
            alt="Google"
            style={{ width: "24px", height: "24px" }}
          />
        </button>
      </form>
    </div>
  );
}

export default Login;