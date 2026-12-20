const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // name
    // email (unique, lowercase)
    // password
    // rollNumber
    // hostel
    // roomNumber
    // role (enum: student, admin, default: student)
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);