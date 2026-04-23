import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || "development_secret", {
    expiresIn: "7d"
  });
};
