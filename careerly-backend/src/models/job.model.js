import mongoose from "mongoose";
import { Schema } from "mongoose"

const JobSchema = new Schema(
  {
    recruiter: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, trim: true, index: true }, // unique slug if desired
    description: { type: String, required: true },
    requirements: [{ type: String }], // skill list / bullets
    responsibilities: [{ type: String }],
    
    salary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: "INR" },
    },
    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "contract", "internship", "remote"],
      default: "full-time",
      index: true,
    },
    isRemote: { type: Boolean, default: false, index: true },
    tags: [{ type: String, index: true }], // categories/skill tags
    status: {
      type: String,
      enum: ["draft", "published", "closed"],
      default: "published",
      index: true,
    },
    applicantsCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Text index for searching jobs
JobSchema.index(
  { title: "text", description: "text", requirements: "text", tags: "text" },
  { weights: { title: 5, tags: 4, description: 2 } }
);

// Geo index if you use coordinates for proximity search
JobSchema.index({ location: "2dsphere" });

// Compound indexes for filtering and sorting
JobSchema.index({ recruiter: 1, createdAt: -1 });
JobSchema.index({ status: 1, employmentType: 1, createdAt: -1 });


const Job = mongoose.model("Job", JobSchema)
export default Job;