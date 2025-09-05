import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="navbar-left">Google Classroom Clone</div>
      <div className="navbar-right">
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/classroom")}>Join</button>
      </div>
    </div>
  );
}

export default Navbar;
