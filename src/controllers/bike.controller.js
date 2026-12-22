import Bike from "../models/bike.model.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";

export const createBike = async (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      category,
      description,
      pricePerHour,
      pricePerDay,
      location,
    } = req.body;

    // Upload all images to Cloudinary
    const uploadedImages = await Promise.all(
      req.files.map((file) => uploadToCloudinary(file.buffer)),
    );
    const bike = await Bike.create({
      name,
      brand,
      model,
      category,
      description,
      pricePerHour,
      pricePerDay,
      location: location,
      images: uploadedImages,
      owner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Bike created successfully",
      data: bike,
    });
  } catch (error) {
    console.error("Create bike error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create bike",
    });
  }
};

export const getBikes = async (req, res) => {
  try {
    const { search, category, city, page = 1, limit = 10 } = req.query;

    const filter = {
      isActive: true,
    };

    // Search by bike name or brand
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
        { model: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by city
    if (city) {
      filter["location.city"] = {
        $regex: `^${city}$`,
        $options: "i",
      };
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * pageSize;

    const [bikes, total] = await Promise.all([
      Bike.find(filter)
        .populate("owner", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageSize),

      Bike.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: bikes,
      pagination: {
        total,
        page: currentPage,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Get bikes error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bikes",
    });
  }
};

export const getBikeById = async (req, res) => {
  try {
    const { id } = req.params;
    const bike = await Bike.findOne({
      _id: id,
      isActive: true,
    });
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: "Bike not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: bike,
    });
  } catch (error) {
    console.error("Get bike details error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid bike ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bike details",
    });
  }
};

export const updateBike = async (req, res) => {
  let uploadedImages = [];

  try {
    const { id } = req.params;

    const allowedFields = [
      "name",
      "brand",
      "model",
      "category",
      "description",
      "pricePerHour",
      "pricePerDay",
      "location",
    ];

    const updates = {};

    // Ignore fields that were not provided or are empty
    for (const field of allowedFields) {
      const value = req.body[field];

      if (value === undefined) continue;

      if (typeof value === "string" && value.trim() === "") {
        continue;
      }

      updates[field] = value;
    }

    // Find bike belonging to logged-in owner
    const bike = await Bike.findOne({
      _id: id,
      owner: req.user._id,
      isActive: true,
    });

    if (!bike) {
      return res.status(404).json({
        success: false,
        message: "Bike not found or you are not its owner",
      });
    }

    // Upload new images if provided
    if (req.files?.length > 0) {
      uploadedImages = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file.buffer)),
      );

      updates.images = uploadedImages;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    // Apply only provided updates
    Object.assign(bike, updates);

    await bike.save();

    return res.status(200).json({
      success: true,
      message: "Bike updated successfully",
      data: bike,
    });
  } catch (error) {
    console.error("Update bike error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid bike ID or field value",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update bike",
    });
  }
};

export const deleteBike = async (req, res) => {
  try {
    const { id } = req.params;

    const bike = await Bike.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id,
        isActive: true,
      },
      {
        $set: {
          isActive: false,
        },
      },
      {
        returnDocument: "after",
      },
    );
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: "Bike not found or you are not it's owner",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Bike deleted successfully",
    });
  } catch (error) {
    console.error("Delete bike error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid bike ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to delete bike",
    });
  }
};

export const getMyBikes = async (req, res) => {
  try {
    const { page = 1, limit = 10, isActive } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

    const filter = {
      owner: req.user._id,
    };

    if (isActive !== undefined) {
      if (!["true", "false"].includes(isActive)) {
        return res.status(400).json({
          success: false,
          message: "isActive must be true or false",
        });
      }

      filter.isActive = isActive === "true";
    }

    const skip = (currentPage - 1) * pageSize;

    const [bikes, totalBikes] = await Promise.all([
      Bike.find(filter).sort({ createdAt: -1 }).skip(skip).limit(pageSize),

      Bike.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: bikes,
      pagination: {
        totalBikes,
        currentPage,
        totalPages: Math.ceil(totalBikes / pageSize),
        pageSize,
      },
    });
  } catch (error) {
    console.error("Get my bikes error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your bikes",
    });
  }
};
