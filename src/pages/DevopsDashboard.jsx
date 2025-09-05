import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png"; // ✅ add a DevOps background image
import { useNavigate } from "react-router-dom";

export default function DevOpsDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: Version Control with Git",
      description: "Set up a Git repository, commit changes, and use branching strategy.",
      date: "July 26, 2025",
    },
    {
      title: "Assignment 2: CI/CD Pipeline",
      description: "Implement a CI/CD pipeline using Jenkins or GitHub Actions.",
      date: "Aug 16, 2025",
    },
    {
      title: "Assignment 3: Docker & Kubernetes",
      description: "Containerize an app with Docker and deploy it on Kubernetes.",
      date: "Aug 31, 2025",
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
      <h1 className="dashboard-title">DevOps Dashboard</h1>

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
