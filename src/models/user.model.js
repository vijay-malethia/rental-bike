import mongoose from "mongoose";
import { USER_ROLE } from "../constants/user.constants";

const userScheme = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },
    phon: {
      type: String,
      trim: true,
    },

    role: {
      type: String,
      enum: Object.values(USER_ROLE),
      required: true,
      default: USER_ROLE.CUSTOMER,
    },
    address: {
      street: { type: String, required: true },
      city: { type: String },
      state: { type: String },
      country: { type: String },
      postalCode: { type: String, required: [true, "Postal Code Required"] },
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

const User = mongoose.model("User", userScheme);
export default User;
