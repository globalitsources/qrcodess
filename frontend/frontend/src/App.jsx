import React from "react";
import VideoQRGenerator from "./components/VideoQRGenerator";
import VideoStats from "./components/VideoStats";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>🎥 Video QR Code Generator with Tracker</h1>
      <VideoQRGenerator />
      <VideoStats/>
    </div>
  );
}

export default App;
