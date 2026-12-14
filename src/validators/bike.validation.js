import { body } from "express-validator";
import { BIKE_CATEGORIES } from "../constants/bike.constants.js";

export const createBikeValidation = [
  body("name").trim().notEmpty().withMessage("Bike name is required"),

  body("brand").trim().notEmpty().withMessage("Brand is required"),

  body("model").trim().notEmpty().withMessage("Model is required"),

  body("category")
    .isIn(Object.values(BIKE_CATEGORIES))
    .withMessage("Invalid bike category"),

  body("description").trim().notEmpty().withMessage("Description is required"),

  body("pricePerDay")
    .isFloat({ min: 1 })
    .withMessage("Daily price must be at least 1"),

  body("pricePerHour")
    .optional({ values: "null" })
    .isFloat({ min: 0 })
    .withMessage("Hourly price cannot be negative"),

  body("location.city").trim().notEmpty().withMessage("City is required"),

  body("location.state").trim().notEmpty().withMessage("State is required"),

  body("location.country").trim().notEmpty().withMessage("Country is required"),
];
