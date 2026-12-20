const express = require("express");
const submissionController = require("../controllers/submission.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware.authUser, submissionController.createSubmission);

module.exports = router;