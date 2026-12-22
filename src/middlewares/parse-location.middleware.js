const parseLocation = (req, res, next) => {
  try {
    const location = req.body.location;

    // If location is not provided, don't modify it
    if (location === undefined || location.trim() === "") {
      delete req.body.location;
      return next();
    }

    if (typeof location === "string") {
      req.body.location = JSON.parse(location);
    }

    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid location JSON format",
    });
  }
};

export default parseLocation;
