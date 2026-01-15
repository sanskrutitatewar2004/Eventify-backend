const express = require("express");
const router = express.Router();

router.post("/theme-details", async (req, res) => {
  const { eventType, theme } = req.body;

  res.json({
    eventType,
    theme,
    decorations: [
      `${theme} themed stage setup`,
      "Elegant floral arrangements",
      "Theme-based entrance decor",
    ],
    costumes: {
      men: ["Traditional sherwani", "Formal suit"],
      women: ["Designer lehenga", "Elegant gown"],
      kids: ["Festive kurta"],
    },
    music: [
      "Soft instrumental background music",
      "Theme-based playlist",
    ],
    food: [
      "Multi-cuisine buffet",
      "Theme-based desserts & drinks",
    ],
    lighting: [
      "Warm ambient lighting",
      "Stage spotlight effects",
    ],
    photography: [
      "Candid photography",
      "Cinematic videography",
    ],
    budgetEstimate: "₹2,50,000 – ₹4,00,000",
    timeline: [
      "Planning & theme selection: 1–2 weeks",
      "Vendor booking: 1 week",
      "Event execution: Event day",
    ],
  });
});

module.exports = router;
