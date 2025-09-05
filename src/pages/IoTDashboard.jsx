import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png"; 
import { useNavigate } from "react-router-dom";

export default function IoTDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: Line-Following Robot with L293D/L298N Motor Driver",
      description: "Develop a line-following robot using the L293D/ L298N motor driver and IR sensors. The robot should detect black lines on a white surface and adjust the motors accordingly using logic control.",
      date: "July 20, 2025",
    },
    {
      title: "Assignment 2: Health Monitoring System",
      description: "Build an IoT project to monitor health parameters with sensors.",
      date: "Aug 10, 2025",
    },
    {
      title: "Assignment 3: Smart Door Lock System with Color Detection and App Control",
      description: "Design a door lock that opens only if the correct colored card/object is shown (via color sensor), and is authorized via an MIT App Inventor-based app.",
      date: "Aug 25, 2025",
    },
  ];

  return (
    <div
      className="dashboard-container"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <h1 className="dashboard-title">Internet of Things Dashboard</h1>

      <div className="assignment-list">
        {assignments.map((a, index) => (
          <div key={index} className="assignment-container">
            <h2>{a.title}</h2>
            <p>{a.description}</p>
            <small><b>Due:</b> {a.date}</small>
            <br />
            <button 
              className="join-btn"
              onClick={() => navigate("/videocall")}
            >
              🎥 Join Live Session
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
