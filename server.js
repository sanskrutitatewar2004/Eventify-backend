require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const countdownRoutes = require("./routes/countdowns");
// ⚠️ Comment this if auth routes are not created yet
// const authRoutes = require("./routes/auth");

const Countdown = require("./models/Countdown");
const aiRoutes = require("./routes/ai");

const app = express();

/* -------------------- MIDDLEWARES -------------------- */
app.use(cors());
app.use(express.json());

/* -------------------- DATABASE -------------------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });

/* -------------------- ROUTES -------------------- */
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.use("/api/countdowns", countdownRoutes);

// Enable this ONLY after auth routes exist
// app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);

/* -------------------- SERVER -------------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});

/* -------------------- CRON: AUTO CLEANUP -------------------- */
// Delete expired countdowns every hour
setInterval(async () => {
  try {
    await Countdown.deleteMany({
      targetDate: { $lt: new Date() },
    });
    console.log("🧹 Expired countdowns cleaned");
  } catch (error) {
    console.error("❌ Cleanup error:", error.message);
  }
}, 60 * 60 * 1000);
