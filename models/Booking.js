const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    turfId: {
      type: Number,
      required: true,
    },
    turfName: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

bookingSchema.index({ turfId: 1, date: 1, time: 1 }, { unique: true }); 
// 🔥 Prevent duplicate slot booking

module.exports = mongoose.model("Booking", bookingSchema);