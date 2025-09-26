import mongoose from "mongoose";
import { Schema } from "mongoose";

const ApplicationSchema = new Schema(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true,
    },
    seeker: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    }, // applicant
    resume: { type: Schema.Types.ObjectId, ref: "Resume" }, // optional reference to the resume used
    coverLetter: { type: String, trim: true },
    message: { type: String, trim: true }, // new: additional message from seeker
    expectedSalary: { type: Number },       // new: optional expected salary
    portfolioUrl: { type: String, trim: true }, // new: optional portfolio link
    status: {
      type: String,
      enum: ["applied", "shortlisted", "rejected", "hired"],
      default: "applied",
      index: true,
    },
    appliedAt: { type: Date, default: Date.now, index: true },
    // store snapshot of resume content/skills at application time to avoid mutability issues
    snapshot: {
      title: { type: String },
      summary: { type: String },
      skills: [{ type: String }],
      raw: { type: Schema.Types.Mixed }, // optional full JSON snapshot
    },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

// Prevent duplicate applications by same seeker to same job (enforced at DB level)
ApplicationSchema.index({ job: 1, seeker: 1 }, { unique: true });

// Common query indexes
ApplicationSchema.index({ job: 1, status: 1, appliedAt: -1 });

const Application = mongoose.model("Application", ApplicationSchema);
export default Application;
