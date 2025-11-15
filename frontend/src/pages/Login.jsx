import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  const googleSuccess = async (cred) => {
    try {
      const res = await API.post("/auth/google", {
        token: cred.credential
      });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert("Google login failed");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "400px",
        margin: "auto",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center"
      }}
    >
      <h2>Login</h2>

      {/* Username Password Login */}
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={login}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          marginTop: "10px",
          borderRadius: "6px",
          backgroundColor: "#646cff",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Login
      </button>

      <p style={{ marginTop: "15px" }}>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>

      <hr style={{ margin: "20px 0" }} />

      {/* Google Login */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <GoogleLogin
          onSuccess={googleSuccess}
          onError={() => alert("Google login failed")}
          size="medium" 
        />
      </div>
    </div>
  );
}
