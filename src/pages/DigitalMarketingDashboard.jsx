import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png"; // ✅ use a digital marketing background
import { useNavigate } from "react-router-dom";

export default function DigitalMarketingDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: SEO Fundamentals",
      description: "Research and optimize a webpage using SEO techniques.",
      date: "July 24, 2025",
    },
    {
      title: "Assignment 2: Social Media Strategy",
      description: "Design and schedule a campaign across 3 platforms.",
      date: "Aug 14, 2025",
    },
    {
      title: "Assignment 3: Google Ads Campaign",
      description: "Create and analyze a Google Ads campaign with reports.",
      date: "Aug 29, 2025",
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
      <h1 className="dashboard-title">Digital Marketing Dashboard</h1>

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
