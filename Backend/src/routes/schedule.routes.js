const express = require("express");
const scheduleController = require("../controllers/schedule.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware.authAdmin, scheduleController.createSchedule);
router.get("/", authMiddleware.authUser, scheduleController.getSchedules);
router.put("/:id", authMiddleware.authAdmin, scheduleController.updateSchedule);

module.exports = router;