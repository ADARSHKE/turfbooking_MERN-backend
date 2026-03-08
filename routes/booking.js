const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/auth");

// CREATE BOOKING
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { turfId, turfName, date, time } = req.body;

    const booking = new Booking({
      userId: req.user.id,
      turfId,
      turfName,
      date,
      time,
    });

    await booking.save();
    res.json({ message: "Booking successful", booking });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Slot already booked" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// GET MY BOOKINGS
router.get("/my", authMiddleware, async (req, res) => {
  const bookings = await Booking.find({ userId: req.user.id });
  res.json(bookings);
});

// DELETE BOOKING
router.delete("/:id", authMiddleware, async (req, res) => {
  await Booking.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ message: "Booking cancelled" });
});

module.exports = router;