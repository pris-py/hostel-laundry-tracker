const submissionModel = require("../models/submission.model");
const scheduleModel = require("../models/schedule.model");

async function createSubmission(req, res) {
  const { schedule, tops, bottoms, others, instructions } = req.body;

  const scheduleDoc = await scheduleModel.findById(schedule);
  if (!scheduleDoc || !scheduleDoc.isActive) {
    return res.status(404).json({ message: "schedule not found" });
  }

  if (new Date() > scheduleDoc.deadline) {
    return res.status(400).json({ message: "submission deadline has passed" });
  }

  const alreadySubmitted = await submissionModel.findOne({
    student: req.user.id,
    schedule,
  });
  if (alreadySubmitted) {
    return res.status(409).json({ message: "already submitted for this day" });
  }

  const submission = await submissionModel.create({
    student: req.user.id,
    schedule,
    tops,
    bottoms,
    others,
    instructions,
  });

  res.status(201).json({
    message: "clothes submitted successfully",
    submission,
  });
}

module.exports = { createSubmission };