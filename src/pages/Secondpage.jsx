// src/pages/Secondpage.jsx
import React from "react";
import "../pages/ClassroomPage.css"; 
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/1.png"; // ✅ your background

export default function Secondpage() {
  const navigate = useNavigate();

  const classes = [
    { title: "Machine Learning", instructor: "MR KSHITIJ SAWANT", route: "/ml" },
    { title: "Adv Web Dev", instructor: "MR KSHITIJ SAWANT", route: "/AdvWebdev" },
    { title: "IoT", instructor: "MISS POONAM GAWADE", route: "/iot" },
    { title: "PCB Designing", instructor: "MR ABHIISHEK JAVRAT", route: "/pcb" },
    { title: "Devops", instructor: "MISS UTKARSHA PAWAR", route: "/Devops" },
    { title: "Digital Marketing", instructor: "MR KHURSHEED MEHTA", route: "/DigitalMarketing" },
  ];

  return (
    <div 
      className="classroom-container"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="cards">
        {classes.map((c, index) => (
          <div key={index} className="card">
            <h2>{c.title}</h2>
            <p>{c.instructor}</p>
            {/* 👇 Navigate to subject-specific dashboard */}
            <button onClick={() => navigate(c.route)}>Join</button>
          </div>
        ))}
      </div>
    </div>
  );
}
