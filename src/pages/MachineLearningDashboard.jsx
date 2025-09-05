import React from "react";
import "./Dashboard.css"; 
import bgImage from "../assets/pattern.png"; 
import { useNavigate } from "react-router-dom";

export default function MachineLearningDashboard() {
  const navigate = useNavigate();

  const assignments = [
    {
      title: "Assignment 1: Basics of Python",
      description: "Excute all python programs from the Basic Guide Python Programs.",
      date: "July 17, 2025 (Batch B1) / July 18, 2025 (Batch B2)",
    },
    {
      title: "Assignment 2: Building a Clean & Robust ML Pipeline on the Iris Dataset",
      description: "To explore, clean, preprocess the Iris dataset and build a K-Nearest Neighbors (KNN) classification model with performance evaluation.",
      date: "Aug 17, 2025",
    },
    {
      title: "Assignment 3: Deploying the Iris Classifier using Streamlit",
      description: "To build an interactive web-based frontend using Streamlit that allows users to input flower features and get species predictions.",
      date: "Aug 17, 2025",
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
      <h1 className="dashboard-title">Machine Learning Dashboard</h1>

      {/* Each assignment in container */}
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
