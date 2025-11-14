import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";

const VideoQRGenerator = () => {
  const [videoLink, setVideoLink] = useState("");
  const [qrData, setQrData] = useState(null);
  const qrRef = useRef();

  const handleGenerate = async () => {
    if (!videoLink) return alert("Please enter a video link");

    try {
      const res = await axios.post("http://localhost:5000/api/videos", {
        videoLink,
      });
      setQrData(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate QR code");
    }
  };

  const handleDownload = () => {
    if (!qrRef.current) return;

    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "qr-code.png";
    link.click();
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>🎥 Video QR Code Generator</h2>

      <div style={boxStyle}>
        <input
          type="text"
          placeholder="Enter video link..."
          value={videoLink}
          onChange={(e) => setVideoLink(e.target.value)}
          style={inputStyle}
        />
        <button onClick={handleGenerate} style={btnStyle}>
          Generate QR
        </button>

        {qrData && (
          <div style={qrBoxStyle} ref={qrRef}>
            <QRCodeCanvas
              value={qrData.qrUrl}
              size={220}
              bgColor="#ffffff"
              fgColor="#4A00E0"
              includeMargin={true}
              level="H"
            />

            <p style={scanTextStyle}>Scan this QR to watch the video 👇</p>

            <a
              href={qrData.qrUrl}
              target="_blank"
              rel="noreferrer"
              style={qrLinkStyle}
            >
              {qrData.qrUrl}
            </a>

            <button onClick={handleDownload} style={downloadBtnStyle}>
              ⬇ Download QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* 🎨 Stylish UI Styles */
const containerStyle = {
  maxWidth: "500px",
  margin: "30px auto",
  textAlign: "center",
  fontFamily: "Arial, sans-serif",
};

const titleStyle = {
  fontSize: "28px",
  fontWeight: "700",
  color: "#4A00E0",
  marginBottom: "20px",
};

const boxStyle = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 0 20px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "90%",
  padding: "12px",
  fontSize: "16px",
  border: "1px solid #ccc",
  borderRadius: "10px",
  marginBottom: "15px",
};

const btnStyle = {
  width: "95%",
  padding: "12px",
  fontSize: "17px",
  fontWeight: "600",
  background: "linear-gradient(90deg, #4A00E0, #8E2DE2)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  marginTop: "5px",
};

const qrBoxStyle = {
  marginTop: "20px",
  padding: "20px",
  background: "#f4f0ff",
  borderRadius: "15px",
  boxShadow: "0 0 15px rgba(0,0,0,0.08)",
};

const scanTextStyle = {
  marginTop: "10px",
  color: "#4A00E0",
  fontWeight: "600",
};

const qrLinkStyle = {
  display: "block",
  marginTop: "10px",
  color: "#c40077",
  fontWeight: "600",
  textDecoration: "none",
};

const downloadBtnStyle = {
  marginTop: "15px",
  padding: "10px 20px",
  background: "linear-gradient(90deg, #FF512F, #DD2476)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
};

export default VideoQRGenerator;
