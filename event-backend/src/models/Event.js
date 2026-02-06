import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: String,
    dateTime: Date,
    venueName: String,
    description: String,
    source: String,
    status: String
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);