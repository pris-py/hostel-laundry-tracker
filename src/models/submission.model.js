const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  schedule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Schedule",
    required: true,
  },
  tops: {
    type: Number,
    default: 0,
    min: 0,
  },
  bottoms: {
    type: Number,
    default: 0,
    min: 0,
  },
  others: {
    type: Number,
    default: 0,
    min: 0,
  },
  instructions: {
    type: String,
    trim: true,
  },
  status: {
    type: String,
    enum: ["submitted", "collected", "washing", "ready", "delivered", "rejected"],
    default: "submitted",
  },
  rejectionReason: {
    type: String,
    trim: true,
  },
});

const submissionModel = mongoose.model("Submission", submissionSchema);
module.exports = submissionModel;