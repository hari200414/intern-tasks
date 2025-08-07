const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// GET /api/jobs - Fetch all jobs with search and filters
router.get("/", async (req, res) => {
  try {
    const {
      search,
      location,
      type,
      page = 1,
      limit = 10,
      sortBy = "postedDate",
      sortOrder = "desc",
    } = req.query;

    // Build query object
    let query = { isActive: true };

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // Location filter
    if (location && location !== "all") {
      query.location = { $regex: location, $options: "i" };
    }

    // Type filter
    if (type && type !== "all") {
      query.type = type;
    }

    // Sort configuration
    const sortConfig = {};
    sortConfig[sortBy] = sortOrder === "desc" ? -1 : 1;

    // Pagination
    const skip = (page - 1) * limit;
    const jobs = await Job.find(query)
      .sort(sortConfig)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Job.countDocuments(query);

    res.json({
      jobs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalJobs: total,
        hasNext: skip + jobs.length < total,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching jobs", error: error.message });
  }
});

// GET /api/jobs/:id - Fetch specific job details
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching job details", error: error.message });
  }
});

// POST /api/jobs - Add new job (Admin only)
router.post("/", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error creating job", error: error.message });
  }
});

// GET /api/jobs/filters/options - Get filter options
router.get("/filters/options", async (req, res) => {
  try {
    const locations = await Job.distinct("location");
    const types = await Job.distinct("type");

    res.json({
      locations: locations.filter((loc) => loc && loc.trim()),
      types: types.filter((type) => type && type.trim()),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching filter options", error: error.message });
  }
});

module.exports = router;
