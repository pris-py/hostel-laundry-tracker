//Logic of APIs:
const jwt = require("jsonwebtoken");  //for token creation
const bcrypt = require("bcrypt");   //for password hashing
const userModel = require("../models/user.model");


async function registerUser(req, res) {

  const { name, email, password, rollNumber, hostel, roomNumber } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ email },
         { rollNumber }
        ],
  });
  if (isUserAlreadyExists) {
    return res.status(409).json({
         message: "user already exists"
         });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    password: hash,
    rollNumber,
    hostel,
    roomNumber,
  });

  const token = jwt.sign({     //creating token
    id: user._id, 
    role: user.role 
    }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(201).json({
    message: "user registered successfully",
    user: { id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role },
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({ 
        message: "invalid credentials" 
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ 
        message: "invalid credentials" 
    });
  }

  const token = jwt.sign({ 
    id: user._id, 
    role: user.role 
    }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(200).json({
    message: "user logged in successfully",
    user: { id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role },
  });
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "user logged out successfully" });
}

async function getMe(req, res) {
  const user = await userModel.findById(req.user.id);

  res.status(200).json({ user });
}

module.exports = { registerUser, loginUser, logoutUser,getMe };