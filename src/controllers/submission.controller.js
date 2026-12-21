const submissionModel = require("../models/submission.model");
const scheduleModel = require("../models/schedule.model");

async function createSubmission(req, res) {
  const { schedule, tops, bottoms, others, instructions } = req.body;

  const scheduleDoc = await scheduleModel.findById(schedule);
  if (!scheduleDoc || !scheduleDoc.isActive) {
    return res.status(404).json({ message: "schedule not found" });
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

async function getMySubmissions(req, res) {
  const submissions = await submissionModel
    .find({ student: req.user.id })
    .populate("schedule")
    .sort({ _id: -1 });

  res.status(200).json({ submissions });
}

module.exports = { createSubmission, getMySubmissions };
module.exports = { createSubmission, getMySubmission};