import User from "../models/user.model.js";
import { hashPassword } from "../utils/password.util.js";

export const register = async (req, res) => {
  try {
    const { name, email, phone, role, password, address } = req.body;

    const exitingUser = await User.findOne({
      email: email,
    });
    if (exitingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    const hashPass = await hashPassword(password);
    const user = await User.create({
      name: name,
      email: email,
      password: hashPass,
      phone: phone,
      role: role,
      address: address,
    });

    return res.status(201).json({
      success: true,
      message: "User registered",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
