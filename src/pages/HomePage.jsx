// src/pages/HomePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css"; 
import backgroundImage from "../assets/bg1.png"; // 👈 make sure the file name matches

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="home-container"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 className="home-title">Welcome to Classroom</h1>
      <button className="home-button" onClick={() => navigate("/classes")}>
        Start
      </button>
    </div>
  );
}
