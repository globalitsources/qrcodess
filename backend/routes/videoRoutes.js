import express from "express";
import Video from "../models/Video.js";

const router = express.Router();

// Create a new QR record
router.post("/", async (req, res) => {
  const { videoLink } = req.body;

  try {
    const video = new Video({ videoLink, visitCount: 0 });
    await video.save();

    // QR code points directly to the video link
    video.qrUrl = videoLink;
    await video.save();

    res.json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Optional: Track visit count without redirecting
router.post("/visit/:id", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).send("Video not found");

    video.visitCount += 1;
    await video.save();

    res.json({ message: "Visit counted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Get all stats
router.get("/", async (req, res) => {
  const videos = await Video.find();
  res.json(videos);
});

export default router;
