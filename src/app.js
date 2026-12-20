// middlewares and create server
const cors = require("cors");
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const scheduleRoutes = require("./routes/schedule.routes");
const submissionRoutes = require("./routes/submission.routes");



const app = express();


app.use(express.json());
app.use(cookieParser());  //reads cookies from incoming requests
app.use(cors());  //lets a different website call your API

app.use("/api/auth", authRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/submissions", submissionRoutes);



module.exports = app;