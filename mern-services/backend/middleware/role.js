const isProvider = (req, res, next) => {
  if (req.user.role !== "provider") {
    return res.status(403).json({ msg: "Provider only access" });
  }
  next();
};

module.exports = { isProvider };