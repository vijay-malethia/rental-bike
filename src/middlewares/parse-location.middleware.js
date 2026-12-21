const parseLocation = (req, res, next) => {
  try {
    if (typeof req.body.location === "string") {
      req.body.location = JSON.parse(req.body.location);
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
