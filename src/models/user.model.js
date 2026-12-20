const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    hostel: {
      type: String,
      required: true,
      enum: {
        values: ["boys", "girls"],
        message: "Hostel must be boys or girls",
        },
    },
    roomNumber: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },
  }
);

const userModel = mongoose.model("User", userSchema);

module.exports=userModel;