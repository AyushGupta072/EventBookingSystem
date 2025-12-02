const express = require("express");
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /api/bookings  (create booking)
router.post("/", auth, async (req, res) => {
  try {
    const { eventId, seats } = req.body;

    if (!eventId || !seats || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ msg: "Event and seats are required" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ msg: "Event not found" });

    // Check already booked seats
    const alreadyBooked = seats.filter((s) => event.bookedSeats.includes(s));
    if (alreadyBooked.length > 0) {
      return res.status(400).json({
        msg: "Some seats are already booked",
        seats: alreadyBooked
      });
    }

    const totalAmount = seats.length * event.basePrice;

    // Create booking
    const booking = await Booking.create({
      user: req.user.userId,
      event: eventId,
      seats,
      totalAmount,
      paymentStatus: "SUCCESS"
    });

    // Update event bookedSeats
    event.bookedSeats.push(...seats);
    await event.save();

    res.json(booking);
  } catch (err) {
    console.error("Create booking error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET /api/bookings/my  (logged-in user's bookings)
router.get("/my", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate("event")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    console.error("Get my bookings error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
