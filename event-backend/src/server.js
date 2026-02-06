import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import eventRoutes from "./routes/event.routes.js";

dotenv.config();

const app = express();

/* middleware */
app.use(cors());
app.use(express.json());

/* 🔴 CONNECT DATABASE (THIS WAS MISSING) */
connectDB();

/* test route */
app.get("/", (req, res) => {
  res.send("API running");
});

/* routes */
app.use("/api/events", eventRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});