const express = require("express");
const Service = require("../models/Service");
const { auth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Public: list all services (optional ?category=)
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const services = await Service.find(filter).populate("provider", "name email");
  res.json(services);
});

router.get("/:id", async (req, res) => {
  const s = await Service.findById(req.params.id).populate("provider", "name email");
  if (!s) return res.status(404).json({ msg: "Not found" });
  res.json(s);
});

// Provider: my services
router.get("/mine/list", auth, requireRole("provider", "admin"), async (req, res) => {
  const services = await Service.find({ provider: req.user._id });
  res.json(services);
});

// Create
router.post("/", auth, requireRole("provider", "admin"), async (req, res) => {
  const { title, description, category, price } = req.body;
  const service = await Service.create({
    title, description, category, price, provider: req.user._id,
  });
  res.json(service);
});

// Update
router.put("/:id", auth, requireRole("provider", "admin"), async (req, res) => {
  const s = await Service.findById(req.params.id);
  if (!s) return res.status(404).json({ msg: "Not found" });
  if (req.user.role !== "admin" && String(s.provider) !== String(req.user._id))
    return res.status(403).json({ msg: "Forbidden" });
  Object.assign(s, req.body);
  await s.save();
  res.json(s);
});

// Delete
router.delete("/:id", auth, requireRole("provider", "admin"), async (req, res) => {
  const s = await Service.findById(req.params.id);
  if (!s) return res.status(404).json({ msg: "Not found" });
  if (req.user.role !== "admin" && String(s.provider) !== String(req.user._id))
    return res.status(403).json({ msg: "Forbidden" });
  await s.deleteOne();
  res.json({ msg: "deleted" });
});

module.exports = router;
