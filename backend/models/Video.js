import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  videoLink: { type: String, required: true },
  qrUrl: { type: String },
  visitCount: { type: Number, default: 0 },
});

export default mongoose.model("Video", videoSchema);
