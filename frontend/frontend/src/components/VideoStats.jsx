import React, { useEffect, useState } from "react";
import axios from "axios";

const VideoStats = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/videos");
        setVideos(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div
      className="stats"
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "40px auto",
        background: "linear-gradient(135deg, #f8f9ff, #eef3ff)",
        borderRadius: "20px",
        boxShadow: "0 0 20px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#4A00E0",
          fontSize: "28px",
          fontWeight: "700",
        }}
      >
        📊 Video QR Statistics
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          overflow: "hidden",
          borderRadius: "12px",
        }}
      >
        <thead>
          <tr style={{ background: "#4A00E0" }}>
            <th style={thStyle}>Video Link</th>
            <th style={thStyle}>QR URL</th>
            <th style={thStyle}>Visits</th>
          </tr>
        </thead>

        <tbody>
          {videos.map((v) => (
            <tr
              key={v._id}
              style={{
                background: "#fff",
                transition: "0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f0e7ff")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#fff")
              }
            >
              <td style={tdStyle}>
                <a style={linkStyle} href={v.videoLink} target="_blank">
                  {v.videoLink}
                </a>
              </td>

              <td style={tdStyle}>
                <a style={qrStyle} href={v.qrUrl} target="_blank">
                  {v.qrUrl}
                </a>
              </td>

              <td style={{ ...tdStyle, fontWeight: "700", color: "#4A00E0" }}>
                {v.visitCount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* 🎨 Styles */
const thStyle = {
  color: "white",
  padding: "12px",
  fontSize: "16px",
  fontWeight: "600",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
  fontSize: "15px",
};

const linkStyle = {
  color: "#4A00E0",
  fontWeight: "600",
  textDecoration: "none",
};

const qrStyle = {
  color: "#e60073",
  fontWeight: "600",
  textDecoration: "none",
};

export default VideoStats;
