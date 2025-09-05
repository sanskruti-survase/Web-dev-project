// src/components/VideoPlayer.jsx
import React from "react";
import "../styles/VideoPlayer.css";

function VideoPlayer({ name }) {
  return (
    <div className="video-player">
      <div className="video-placeholder">{name}</div>
    </div>
  );
}

export default VideoPlayer;
