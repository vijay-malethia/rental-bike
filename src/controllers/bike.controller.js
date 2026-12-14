import Bike from "../models/bike.model.js";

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

    const bike = await Bike.create({
      name,
      brand,
      model,
      category,
      description,
      pricePerHour,
      pricePerDay,
      location,
      owner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Bike successfully created",
      data: bike,
    });
  } catch (error) {
    console.log(`Bike controller createbike error: ${error}`);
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
