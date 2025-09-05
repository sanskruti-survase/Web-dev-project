import React, { useRef, useState, useEffect } from "react";
import "./VideoCallPage.css";

export default function VideocallPage() {
  const videoRef = useRef(null);
  const audioRef = useRef(null); // new audio ref
  const canvasRef = useRef(null);

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEraser, setIsEraser] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [screenStream, setScreenStream] = useState(null);

  // keep reference of current stream
  const currentStream = useRef(null);

  // Start camera & mic
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      if (audioRef.current) {
        audioRef.current.srcObject = stream; // play mic sound separately
      }

      stopTracks(currentStream.current);
      currentStream.current = stream;
    } catch (err) {
      console.error("Error accessing camera/mic:", err);
    }
  };

  const stopTracks = (stream) => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  useEffect(() => {
    if (!isScreenSharing) {
      startCamera();
    }
    return () => stopTracks(currentStream.current); // cleanup on unmount
  }, [isScreenSharing]);

  // Toggle mic without restarting stream
  const toggleMic = () => {
    const audioTracks = currentStream.current?.getAudioTracks();
    if (audioTracks && audioTracks.length > 0) {
      const enabled = !micOn;
      audioTracks[0].enabled = enabled;
      setMicOn(enabled);
    }
  };

  // Toggle camera without restarting stream
  const toggleCamera = () => {
    const videoTracks = currentStream.current?.getVideoTracks();
    if (videoTracks && videoTracks.length > 0) {
      const enabled = !cameraOn;
      videoTracks[0].enabled = enabled;
      setCameraOn(enabled);
    }
  };

  // Chat
  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, sender: "You" }]);
      setInput("");
    }
  };

  // Whiteboard
  const startDrawing = (e) => {
    setIsDrawing(true);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineCap = "round";

    if (isEraser) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 18;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;
    }

    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.globalCompositeOperation = "source-over";
  };

  // Screen sharing
  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setScreenStream(stream);
        stream.getVideoTracks()[0].onended = stopScreenShare;
        setIsScreenSharing(true);
      } catch (err) {
        console.error("Error sharing screen:", err);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    stopTracks(screenStream);
    setScreenStream(null);
    setIsScreenSharing(false);
    startCamera();
  };

  return (
    <div className="video-call">
      <div className="video-wrapper">
        {/* Video */}
        <div className="video-container">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="video-feed"
          />
          <audio ref={audioRef} autoPlay /> {/* New audio element */}
          <div className="controls">
            <button onClick={toggleMic}>
              {micOn ? "Mute Mic" : "Unmute Mic"}
            </button>
            <button onClick={toggleCamera}>
              {cameraOn ? "Turn Off Camera" : "Turn On Camera"}
            </button>
            <button onClick={toggleScreenShare}>
              {isScreenSharing ? "Stop Screen Share" : "Share Screen"}
            </button>
          </div>
        </div>

        {/* Chat */}
        <div className="chat-container">
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div key={index} className="chat-message">
                <strong>{msg.sender}: </strong>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>

        {/* Whiteboard */}
        <div className="board-container">
          <h3>Whiteboard</h3>
          <canvas
            ref={canvasRef}
            className="board"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
          <button onClick={() => setIsEraser(!isEraser)}>
            {isEraser ? "Use Pen" : "Use Eraser"}
          </button>
        </div>
      </div>
    </div>
  );
}
