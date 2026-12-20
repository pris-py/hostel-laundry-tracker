const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  laundryDate: {
    type: Date,
    required: true,
  },
  deadline: {
    type: Date,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Schedule", scheduleSchema);