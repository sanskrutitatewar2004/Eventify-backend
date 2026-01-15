const express = require("express");
const router = express.Router();
const Countdown = require("../models/Countdown");

const themeSuggestions = require("../data/themeSuggestions");
const calculateBudget = require("../utils/budgetCalculator");

/* ---------- BASIC ROUTES ---------- */

// Get all countdowns
router.get("/", async (req, res) => {
  const events = await Countdown.find().sort({ createdAt: -1 });
  res.json(events);
});

// Get single countdown
router.get("/:id", async (req, res) => {
  const event = await Countdown.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
});

// Create countdown
router.post("/", async (req, res) => {
  const event = new Countdown(req.body);
  await event.save();
  res.json(event);
});

// Delete countdown
router.delete("/:id", async (req, res) => {
  await Countdown.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
});

/* ---------- SAVE THEME ---------- */

router.put("/:id/theme", async (req, res) => {
  const { theme } = req.body;

  const updated = await Countdown.findByIdAndUpdate(
    req.params.id,
    { theme },
    { new: true }
  );

  if (!updated) return res.status(404).json({ message: "Event not found" });
  res.json(updated);
});

/* ---------- MODULE A: SUGGESTIONS ---------- */

router.get("/:id/suggestions", async (req, res) => {
  const event = await Countdown.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  res.json(
    themeSuggestions[event.eventType] || {
      themes: [],
      costumes: [],
      partyIdeas: [],
    }
  );
});

/* ---------- MODULE B: BUDGET PLANNER ---------- */

router.post("/:id/budget", async (req, res) => {
  const { total, guests } = req.body;

  const event = await Countdown.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  const breakdown = calculateBudget(total, event.eventType);

  event.budget = { total, guests, breakdown };
  await event.save();

  res.json(event.budget);
});

/* ---------- MODULE C: TASK MANAGER ---------- */

// Add task
router.post("/:id/tasks", async (req, res) => {
  const event = await Countdown.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  event.tasks.push({ title: req.body.title });
  await event.save();

  res.json(event.tasks);
});

// Toggle task
router.patch("/:id/tasks/:taskId", async (req, res) => {
  const event = await Countdown.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  const task = event.tasks.id(req.params.taskId);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.completed = !task.completed;
  await event.save();

  res.json(task);
});

module.exports = router;
