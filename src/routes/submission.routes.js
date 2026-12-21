const express = require("express");
const submissionController = require("../controllers/submission.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware.authUser, submissionController.createSubmission);
router.post("/for-student", authMiddleware.authAdmin, submissionController.createSubmissionForStudent);
router.get("/my", authMiddleware.authUser, submissionController.getMySubmissions);
router.get("/stats", authMiddleware.authAdmin, submissionController.getStats);
router.get("/", authMiddleware.authAdmin, submissionController.getAllSubmissions);
router.get("/:id", authMiddleware.authUser, submissionController.getSubmissionById);
router.patch("/:id/status", authMiddleware.authAdmin, submissionController.updateStatus);
router.patch("/:id/counts", authMiddleware.authAdmin, submissionController.updateCounts);
router.patch("/:id/reject", authMiddleware.authAdmin, submissionController.rejectSubmission);

module.exports = router;