    // src/models/user.model.js

    import mongoose from "mongoose";
    import { Schema } from "mongoose";

    /**
     * Email regex pattern
     * Ensures the email follows standard formats like:
     * - test@example.com
     * - john.doe@domain.co
     * - user123@my-site.org
     */
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Phone number regex pattern
     * Simple validation to match common formats:
     * - +1 555-555-5555
     * - (123) 456 7890
     * - 9876543210
     * - +91 98765 43210
     */
    const PHONE_REGEX = /^[+]?[\d\s\-()]{7,20}$/;

    /**
     * User Schema
     * ------------
     * Defines the structure of the user document in MongoDB.
     */
    const UserSchema = new Schema(
      {
        // -----------------------------
        // Basic Information
        // -----------------------------
        firstName: {
          type: String,
          trim: true,
          required: true,
          maxlength: 80,
          index: true, // indexed for faster search
        },
        lastName: {
          type: String,
          trim: true,
          required: true,
          maxlength: 80,
          index: true,
        },
        email: {
          type: String,
          required: true,
          unique: true,
          lowercase: true,
          trim: true,
          match: EMAIL_REGEX,
        },
        password: {
          type: String,
          required: true, // hashed password (bcrypt)
        },
        role: {
          type: String,
          enum: ["seeker", "recruiter", "admin"],
          default: "seeker",
          index: true,
        },
        bio: {
          type: String,
          trim: true,
          maxlength: 1000,
        },

        // -----------------------------
        // Location Information
        // -----------------------------
        location: {
          city: { type: String, index: true },
          region: { type: String },
          country: { type: String, index: true },
        },

        // -----------------------------
        // Contact & Media
        // -----------------------------
        phone: { type: String, match: PHONE_REGEX },
        avatarId: { type: mongoose.Types.ObjectId }, // GridFS file id or S3 reference
        socials: {
          linkedin: { type: String, trim: true },
          github: { type: String, trim: true },
        },

        // -----------------------------
        // Skills & Verification
        // -----------------------------
        skills: [{ type: String, index: true }], // skill tags
        isVerified: { type: Boolean, default: false, index: true },

        // -----------------------------
        // OTP & Reset Tokens
        // -----------------------------
        otp: { type: String }, // store OTP for verification or password reset
        otpExpiresAt: { type: Date },
        otpResetToken: { type: String },
        otpResetExpiresAt: { type: Date },

        // -----------------------------
        // Subscription / Plan (for SaaS apps)
        // -----------------------------
        subscription: {
      plan: { type: Schema.Types.ObjectId, ref: "SubscriptionPlan" },
      tier: { type: String, enum: ["free","pro","enterprise"], default:"free" },
      expiresAt: { type: Date },
      isActive: { type: Boolean, default: true }
    },
      },
      {
        timestamps: true, // adds createdAt and updatedAt fields
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
      }
    );

    // -----------------------------
    // Virtuals
    // -----------------------------

    /**
     * fullName
     * Combines firstName and lastName
     * Usage: user.fullName
     */
    UserSchema.virtual("fullName").get(function () {
      return `${this.firstName} ${this.lastName}`;
    });

    // -----------------------------
    // Indexes
    // -----------------------------

    // Text index for searching by name, bio, or skills
    UserSchema.index(
      {
        firstName: "text",
        lastName: "text",
        bio: "text",
        skills: "text",
      },
      {
        weights: { firstName: 5, lastName: 5, skills: 4, bio: 1 },
      }
    );

    // Compound index: often queried combination of role + subscription tier
    UserSchema.index({ role: 1, "subscription.tier": 1 });

    // -----------------------------
    // Export Model
    // -----------------------------
    const User = mongoose.model("User", UserSchema);
    export default User;
