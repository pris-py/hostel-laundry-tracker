const scheduleModel = require("../models/schedule.model");

async function createSchedule(req, res) {
  const { laundryDate } = req.body;

  const schedule = await scheduleModel.create({ laundryDate });

  res.status(201).json({
    message: "schedule created successfully",
    schedule,
  });
}

async function getSchedules(req, res) {
  const schedules = await scheduleModel.find().sort({ laundryDate: -1 });

  res.status(200).json({ schedules });
}

async function updateSchedule(req, res) {
  const { id } = req.params;
  const { laundryDate, isActive } = req.body;

  const schedule = await scheduleModel.findByIdAndUpdate(
    id,
    { laundryDate,isActive },
    { new: true }
  );

  if (!schedule) {
    return res.status(404).json({ message: "schedule not found" });
  }

  res.status(200).json({
    message: "schedule updated successfully",
    schedule,
  });
}



module.exports = { createSchedule, getSchedules, updateSchedule };