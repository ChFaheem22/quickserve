const express = require("express");
const Booking = require("../models/Booking");
const Service = require("../models/Service");
const { auth, requireRole } = require("../middleware/auth");

const router = express.Router();

// User books a service
router.post("/", auth, async (req, res) => {
  const { serviceId, address, phone, date } = req.body;
  const service = await Service.findById(serviceId);
  if (!service) return res.status(404).json({ msg: "Service not found" });
  const booking = await Booking.create({
    service: serviceId, user: req.user._id, address, phone, date,
  });
  res.json(booking);
});

// User: my bookings
router.get("/mine", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate({ path: "service", populate: { path: "provider", select: "name email" } });
  res.json(bookings);
});

// Provider: bookings on my services
router.get("/provider", auth, requireRole("provider", "admin"), async (req, res) => {
  const myServices = await Service.find({ provider: req.user._id }).select("_id");
  const ids = myServices.map((s) => s._id);
  const bookings = await Booking.find({ service: { $in: ids } })
    .populate("service")
    .populate("user", "name email");
  res.json(bookings);
});

// Update status (provider/admin)
router.put("/:id/status", auth, requireRole("provider", "admin"), async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("service");
  if (!booking) return res.status(404).json({ msg: "Not found" });
  if (req.user.role !== "admin" && String(booking.service.provider) !== String(req.user._id))
    return res.status(403).json({ msg: "Forbidden" });
  booking.status = req.body.status || booking.status;
  await booking.save();
  res.json(booking);
});

module.exports = router;
