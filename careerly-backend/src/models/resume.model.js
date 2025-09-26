import mongoose from "mongoose";
import { Schema } from "mongoose";

const ResumeSchema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    }, // seeker
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
      index: true,
    },

    textSearch: { type: String, default: "" },
    public: { type: Boolean, default: false, index: true },
    files: [
      {
        // store any uploaded files (original resume upload)
        fileId: { type: Schema.Types.ObjectId }, // GridFS id or external id
        filename: { type: String },
        mimeType: { type: String },
        size: { type: Number },
      },
    ],
    previewImageId: { type: Schema.Types.ObjectId }, // optional preview image
    tags: [{ type: String, index: true }],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Text index for resume search (title + textSearch + tags)
ResumeSchema.index(
  { title: "text", textSearch: "text", tags: "text" },
  { weights: { title: 5, textSearch: 3, tags: 2 } }
);

// Compound indexes for common queries: owner + createdAt, public + tags
ResumeSchema.index({ owner: 1, createdAt: -1 });
ResumeSchema.index({ public: 1, tags: 1 });

// Optional: Pre-save fill textSearch from sections if missing (example)
ResumeSchema.pre("save", function (next) {
  if (!this.textSearch && this.sections) {
    // naive flatten; you can do more advanced extraction
    try {
      const secs = JSON.stringify(this.sections);
      // strip JSON punctuation lightly
      this.textSearch = secs.replace(/["{}[\],:]/g, " ");
    } catch (err) {
      this.textSearch = "";
    }
  }
  next();
});

const Resume = mongoose.model("Resume", ResumeSchema);

export default Resume;
