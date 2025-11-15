import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "40px",
          width: "100%",
          minHeight: "calc(100vh - 60px)", 
          backgroundColor: "#f0f2f5",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "600px",
          }}
        >
          <Routes>
            {/* LOGIN PAGE */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* APP PAGES */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />

            {/* DEFAULT */}
            <Route path="*" element={<Login />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
