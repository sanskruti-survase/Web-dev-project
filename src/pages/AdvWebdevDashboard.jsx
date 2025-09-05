import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png";  // ✅ Change background image
import { useNavigate } from "react-router-dom";

export default function AdvWebDevDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: Calendar View",
      description: "Show tasks on a Monthly/Weekly calendar so users can see deadlines and upcoming work at a glance.",
      date: "July 25, 2025",
    },
    {
      title: "Assignment 2: Focus Mode (Pomodoro)",
      description: "A distraction-free page with a 25/5 Pomodoro timer. Optionally attach a session to a task and log focused time to Supabase.",
      date: "Aug 10, 2025",
    },
    {
      title: "Assignment 3: Notes / Scratchpad",
      description: "Quick notes that aren’t full tasks. Support create/edit/delete, optional labels, and pinning.",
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
      <h1 className="dashboard-title">Advanced Web Development Dashboard</h1>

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
