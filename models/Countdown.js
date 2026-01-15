const mongoose = require("mongoose");

const countdownSchema = new mongoose.Schema({
  title: { type: String, required: true },

  eventType: {
    type: String,
    enum: ["birthday", "wedding", "party", "anniversary"],
    required: true,
  },

  description: String,

  targetDate: { type: Date, required: true },

  theme: String,

  timeZone: { type: String, default: "Asia/Kolkata" },

  // 💰 Budget Planner
  budget: {
    total: { type: Number, default: 0 },
    guests: { type: Number, default: 0 },
    breakdown: {
      venue: { type: Number, default: 0 },
      food: { type: Number, default: 0 },
      decor: { type: Number, default: 0 },
      costume: { type: Number, default: 0 },
      misc: { type: Number, default: 0 },
    },
  },

  // ✅ Task & Checklist Manager
  tasks: [
    {
      title: { type: String, required: true },
      completed: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now },
    },
  ],

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Countdown", countdownSchema);
