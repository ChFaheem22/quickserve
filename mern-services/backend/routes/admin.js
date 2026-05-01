const express = require("express");
const User = require("../models/User");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const { auth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.use(auth, requireRole("admin"));

router.get("/users", async (_req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

router.put("/users/:id/role", async (req, res) => {
  const { role } = req.body;
  if (!["user", "provider", "admin"].includes(role))
    return res.status(400).json({ msg: "Bad role" });
  const u = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
  res.json(u);
});

router.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "deleted" });
});

router.get("/services", async (_req, res) => {
  const services = await Service.find().populate("provider", "name email");
  res.json(services);
});

router.delete("/services/:id", async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ msg: "deleted" });
});

router.get("/bookings", async (_req, res) => {
  const bookings = await Booking.find()
    .populate("user", "name email")
    .populate({ path: "service", populate: { path: "provider", select: "name email" } });
  res.json(bookings);
});

module.exports = router;
