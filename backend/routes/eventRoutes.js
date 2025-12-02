const express = require("express");
const Event = require("../models/Event");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/events  (public)
router.get("/", async (req, res) => {
  try {
    const events = await Event.find({ status: "ACTIVE" }).sort({ dateTime: 1 });
    res.json(events);
  } catch (err) {
    console.error("Get events error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET /api/events/:id (public)
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ msg: "Event not found" });
    res.json(event);
  } catch (err) {
    console.error("Get event error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// POST /api/events (Admin only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ msg: "Admin access required" });
    }

    const {
      title,
      description,
      category,
      dateTime,
      city,
      venueName,
      address,
      basePrice,
      totalSeats
    } = req.body;

    if (!title || !dateTime || !basePrice) {
      return res
        .status(400)
        .json({ msg: "Title, dateTime & basePrice are required" });
    }

    const event = await Event.create({
      title,
      description,
      category,
      dateTime,
      city,
      venueName,
      address,
      basePrice,
      totalSeats: totalSeats || 50,
      bookedSeats: []
    });

    res.json(event);
  } catch (err) {
    console.error("Create event error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
