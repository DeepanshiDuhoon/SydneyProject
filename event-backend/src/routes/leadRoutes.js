import express from "express";
import Lead from "../models/Lead.js";

const router = express.Router();

/**
 * SAVE email + consent (GET TICKETS)
 */
router.post("/", async (req, res) => {
  try {
    const { email, consent, eventId } = req.body;
    await Lead.create({ email, consent, eventId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;