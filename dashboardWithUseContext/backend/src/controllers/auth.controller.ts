// src/controllers/auth.controller.ts
import { Request, Response } from "express";
import { User } from "../models/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
};

// REGISTER
export const register = async (req: Request, res: Response) => {
  const { firstName, email, password, confirmPassword, phone } = req.body;

  console.log("BODY:", req.body);

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);
  console.log({ firstName, email, phone, password: hashed });
  const user = await User.create({
    firstName,
    email,
    password: hashed,
    phone,
  });

  console.log({ firstName, email, phone, password: hashed });
  res.json({
    token: generateToken(user._id.toString()),
    user,
  });
};

// LOGIN
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid email" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  res.json({
    token: generateToken(user._id.toString()),
    user,
  });
};

// GET ME (token verify)
export const getMe = async (req: any, res: Response) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

// UPDATE (PUT/PATCH)
export const updateUser = async (req: any, res: Response) => {
  const user = await User.findByIdAndUpdate(req.user.id, req.body, {
    new: true,
  });
  res.json(user);
};

// DELETE
export const deleteUser = async (req: any, res: Response) => {
  await User.findByIdAndDelete(req.user.id);
  res.json({ message: "User deleted" });
};
