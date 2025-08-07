const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job is required"],
    },
    applicant: {
      name: {
        type: String,
        required: [true, "Applicant name is required"],
        trim: true,
      },
      email: {
        type: String,
        required: [true, "Email is required"],
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
      },
      phone: {
        type: String,
        trim: true,
      },
      resume: {
        type: String, // URL to uploaded resume
      },
    },
    coverLetter: {
      type: String,
      max_length: [1000, "Cover letter cannot exceed 1000 characters"],
    },
    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"],
      default: "pending",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one application per job per email
applicationSchema.index({ job: 1, "applicant.email": 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
