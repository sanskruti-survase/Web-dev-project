import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoPlayer from "../components/VideoPlayer";
import Chat from "../components/Chat";
import Whiteboard from "../components/Whiteboard";
import "./ClassroomPage.css"; // optional

function ClassroomPage() {
  return (
    <div className="classroom-page">
      <Navbar />
      <div className="classroom-content">
        <Sidebar />
        <div className="main-area">
          <div className="video-whiteboard">
            <VideoPlayer />
            <Whiteboard />
          </div>
          <Chat />
        </div>
      </div>
    </div>
  );
}

export default ClassroomPage;
