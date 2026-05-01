const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  role: {
    type: String,
    enum: ["user", "provider", "admin"],
    default: "user"
  },

  providerType: {
    type: String,
    default: null
  }
});

module.exports = mongoose.model("User", userSchema);