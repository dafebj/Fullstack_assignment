import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const register = async () => {
    try {
      const res = await API.post("/auth/register", {
        username,
        email,
        password
      });
      alert("Registration successful! You can now log in.");
      nav("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Registration failed");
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
      <h2>Register</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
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
        onClick={register}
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
        Register
      </button>

      <p style={{ marginTop: "15px" }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}
