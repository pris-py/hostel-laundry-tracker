// middlewares and create server
const cors = require("cors");
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");


const app = express();


app.use(express.json());
app.use(cookieParser());  //reads cookies from incoming requests
app.use(cors());  //lets a different website call your API
app.use("/api/auth", authRoutes);



module.exports = app;