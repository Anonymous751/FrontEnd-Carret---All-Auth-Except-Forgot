// src/models/subscription.model.js
import mongoose from "mongoose";
import { Schema } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    // Reference the user who owns this subscription
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },

    // Subscription plan info
    plan: { type: Schema.Types.ObjectId, ref: "SubscriptionPlan", required: true },
    tier: { type: String, enum: ["free", "pro", "enterprise"], required: true },
    price: { type: Number, required: true },
    durationInDays: { type: Number, required: true },

    // Subscription features
    features: [String],

    // Status & expiry
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

// Optional: Populate user details (name + email) when querying
SubscriptionSchema.pre(/^find/, function (next) {
  this.populate({
    path: "user",
    select: "firstName lastName email", // populate only these fields
  }).populate({
    path: "plan",
    select: "name price durationInDays features",
  });
  next();
});

const Subscription = mongoose.model("Subscription", SubscriptionSchema);
export default Subscription;
