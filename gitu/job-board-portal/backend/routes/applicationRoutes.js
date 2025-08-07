const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Job = require("../models/Job");

// POST /api/applications - Submit new application
router.post("/", async (req, res) => {
  try {
    const { jobId, applicant, coverLetter } = req.body;

    // Validate job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      "applicant.email": applicant.email,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this position",
      });
    }

    // Create new application
    const application = new Application({
      job: jobId,
      applicant,
      coverLetter,
    });

    await application.save();

    // Populate job details in response
    await application.populate("job", "title company location");

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({
        message: "You have already applied for this position",
      });
    } else {
      res.status(400).json({
        message: "Error submitting application",
        error: error.message,
      });
    }
  }
});

// GET /api/applications/job/:jobId - Get applications for a specific job
router.get("/job/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;

    const applications = await Application.find({ job: jobId })
      .populate("job", "title company location")
      .sort({ appliedDate: -1 });

    res.json({
      applications,
      total: applications.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching applications",
      error: error.message,
    });
  }
});

// GET /api/applications/user/:email - Get applications by user email
router.get("/user/:email", async (req, res) => {
  try {
    const { email } = req.params;

    const applications = await Application.find({ "applicant.email": email })
      .populate("job", "title company location salary type")
      .sort({ appliedDate: -1 });

    res.json({
      applications,
      total: applications.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user applications",
      error: error.message,
    });
  }
});

// GET /api/applications/:id - Get specific application details
router.get("/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      "job"
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching application details",
      error: error.message,
    });
  }
});

// PUT /api/applications/:id/status - Update application status (for employers)
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "reviewed", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("job");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating application status",
      error: error.message,
    });
  }
});

// GET /api/applications/stats/:jobId - Get application statistics for a job
router.get("/stats/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;

    const stats = await Application.aggregate([
      { $match: { job: mongoose.Types.ObjectId(jobId) } },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = await Application.countDocuments({ job: jobId });

    res.json({
      totalApplications,
      stats: stats.reduce((acc, curr) => {
        acc[curr._id] = curr.count;
        return acc;
      }, {}),
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching application statistics",
      error: error.message,
    });
  }
});

module.exports = router;
