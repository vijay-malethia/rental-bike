import mongoose from "mongoose";
import { BIKE_CATEGORIES } from "../constants/bike.constants.js";

const bikeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      required: true,
      trim: true,
    },

    model: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: Object.values(BIKE_CATEGORIES),
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    pricePerHour: {
      type: Number,
      min: 0,
      default: null,
    },

    pricePerDay: {
      type: Number,
      required: true,
      min: 1,
    },

    location: {
      city: {
        type: String,
        required: true,
        trim: true,
      },
      state: {
        type: String,
        required: true,
        trim: true,
      },
      country: {
        type: String,
        required: true,
        trim: true,
      },
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },
        publicId: {
          type: String,
          required: true,
        },
      },
    ],

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Useful for filtering active bikes by category and location
bikeSchema.index({ isActive: 1, category: 1, "location.city": 1 });

const Bike = mongoose.model("Bike", bikeSchema);

export default Bike;
