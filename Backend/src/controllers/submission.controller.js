const submissionModel = require("../models/submission.model");
const scheduleModel = require("../models/schedule.model");
const userModel = require("../models/user.model");

async function createSubmission(req, res) {
  const { schedule, tops, bottoms, others } = req.body;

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
  });

  res.status(201).json({
    message: "clothes submitted successfully",
    submission,
  });
}

async function createSubmissionForStudent(req, res) {
  const { rollNumber, schedule, tops, bottoms, others } = req.body;

  const student = await userModel.findOne({ rollNumber });
  if (!student) {
    return res.status(404).json({ message: "student not found" });
  }

  const alreadySubmitted = await submissionModel.findOne({
    student: student._id,
    schedule,
  });
  if (alreadySubmitted) {
    return res.status(409).json({ message: "already submitted for this day" });
  }

  const submission = await submissionModel.create({
    student: student._id,
    schedule,
    tops,
    bottoms,
    others,
  });

  res.status(201).json({
    message: "submission added for student",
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

async function getAllSubmissions(req, res) {
  const { status } = req.query;
  const filter = status ? { status } : {};

  const submissions = await submissionModel
    .find(filter)
    .populate("student", "name rollNumber hostel roomNumber")
    .populate("schedule")
    .sort({ _id: -1 });

  res.status(200).json({ submissions });
}

async function getSubmissionById(req, res) {
  const { id } = req.params;

  const submission = await submissionModel
    .findById(id)
    .populate("student", "name rollNumber hostel roomNumber")
    .populate("schedule");

  if (!submission) {
    return res.status(404).json({ message: "submission not found" });
  }

  if (req.user.role !== "admin" && submission.student._id.toString() !== req.user.id) {
    return res.status(403).json({ message: "access denied" });
  }

  res.status(200).json({ submission });
}

async function updateStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  const submission = await submissionModel.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );

  if (!submission) {
    return res.status(404).json({ message: "submission not found" });
  }

  res.status(200).json({
    message: "status updated successfully",
    submission,
  });
}

async function updateCounts(req, res) {
  const { id } = req.params;
  const { tops, bottoms, others } = req.body;

  const submission = await submissionModel.findByIdAndUpdate(
    id,
    { tops, bottoms, others },
    { new: true, runValidators: true }
  );

  if (!submission) {
    return res.status(404).json({ message: "submission not found" });
  }

  res.status(200).json({
    message: "counts updated successfully",
    submission,
  });
}

async function getStats(req, res) {
  const stats = await submissionModel.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  res.status(200).json({ stats });
}

async function rejectSubmission(req, res) {
  const { id } = req.params;

  const submission = await submissionModel.findByIdAndUpdate(
    id,
    { status: "rejected" },
    { new: true }
  );

  if (!submission) {
    return res.status(404).json({ message: "submission not found" });
  }

  res.status(200).json({
    message: "submission rejected",
    submission,
  });
}

module.exports = {
  createSubmission,
  createSubmissionForStudent,
  getMySubmissions,
  getAllSubmissions,
  getSubmissionById,
  updateStatus,
  updateCounts,
  getStats,
  rejectSubmission
};