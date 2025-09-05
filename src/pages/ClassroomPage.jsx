import React from "react";
import { useNavigate } from "react-router-dom";
import "./ClassroomPage.css";

export default function ClassroomPage() {
  const navigate = useNavigate();

  const classes = [
    { title: "Machine Learning", instructor: "MR KSHITIJ SAWANT", videoId: "GwIo3gDZCVQ" },
    { title: "Adv Web Dev", instructor: "MR KSHITIJ SAWANT", videoId: "3qBXWUpoPHo" },
    { title: "IoT", instructor: "MISS POONAM GAWADE", videoId: "LlhmzVL5bm8" },
    { title: "PCB Designing", instructor: "MR ABHIISHEK JAVRAT", videoId: "ESnDQl7ZM5o" },
    { title: "Devops", instructor: "MISS UTKARSHA PAWAR", videoId: "ghR7kEcPz60" },
    { title: "Digital Marketing", instructor: "MR KHURSHEED MEHTA", videoId: "nJ4bR3ccKzc" }
  ];

  return (
    <div className="classroom-container">
      {classes.map((cls, index) => (
        <div key={index} className="class-card" onClick={() => navigate(`/videocall/${cls.videoId}`)}>
          <h2>{cls.title}</h2>
          <p>{cls.instructor}</p>
          <button>Join</button>
        </div>
      ))}
    </div>
  );
}
