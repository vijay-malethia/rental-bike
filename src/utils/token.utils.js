import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  return jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );
};

export const verifyToken = (pass) => {
  return jwt.verify(pass, process.env.JWT_SECRET);
};
