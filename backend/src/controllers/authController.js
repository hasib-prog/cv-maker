import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { catchAsync } from "../utils/catchAsync.js";

export const signup = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("An account with this email already exists.");
  }

  const user = await User.create({ name, email, password });

  res.status(201).json({
    message: "Account created successfully.",
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  res.json({
    message: "Login successful.",
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

export const getProfile = catchAsync(async (req, res) => {
  res.json(req.user);
});
