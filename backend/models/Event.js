const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    category: String,                  // Movie, Concert, Comedy, etc.
    dateTime: { type: Date, required: true },
    city: String,
    venueName: String,
    address: String,
    basePrice: { type: Number, required: true },
    totalSeats: { type: Number, default: 50 },
    bookedSeats: [String],             // e.g. ["A1", "A2"]
    status: { type: String, default: "ACTIVE" } // ACTIVE / CANCELED
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
