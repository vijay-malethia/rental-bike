import User from "../models/user.model.js";

export const getUser = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.user.id,
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Fetched Successfully",
      data: user,
    });
  } catch (error) {
    console.log(`user contriller getUser error: ${error}`);
    return res.status(501).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
