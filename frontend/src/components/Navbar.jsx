import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();   

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/Login");            
  };

  return (
    <nav
      style={{
        padding: "15px",
        background: "#EEE",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <div>
        <Link to="/dashboard" style={{ marginRight: "10px" }}>Dashboard</Link>
        <Link to="/products" style={{ marginRight: "10px" }}>Products</Link>
      </div>

      <button onClick={logout} style={{ padding: "6px 12px" }}>
        Logout
      </button>
    </nav>
  );
}
