import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png"; // ✅ Add PCB background image
import { useNavigate } from "react-router-dom";

export default function PCBDesigningDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: Auto cut-off battery charging circuit using LM358.",
      date: "July 26, 2025",
    },
    {
      title: "Assignment 2: Adjustable Duty Cycle PWM Generator Circuit using IC555.",
      date: "Aug 16, 2025",
    },
    {
      title: "Assignment 3: Lie detector circuit ",
      date: "Aug 30, 2025",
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
      <h1 className="dashboard-title">PCB Designing Dashboard</h1>

      <div className="assignment-list">
        {assignments.map((a, index) => (
          <div key={index} className="assignment-container">
            <h2>{a.title}</h2>
            <p>{a.description}</p>
            <small>
              <b>Due:</b> {a.date}
            </small>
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
