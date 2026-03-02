import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User, { IUser } from "../../models/user";
import { RegisterInput, LoginInput } from "@repo/validators";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_change_me_in_prod";

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await User.findOne({ email: data.email.toLowerCase() });
  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    ...data,
    email: data.email.toLowerCase(),
    password: hashedPassword,
  });

  const token = generateToken(user._id.toString());

  const userJson = user.toObject();
  delete userJson.password; // Important: remove sensitive data

  return { user: userJson, token };
};

export const loginUser = async (data: LoginInput) => {
  const user = await User.findOne({ email: data.email.toLowerCase() }).select("+password");
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user._id.toString());

  const userJson = user.toObject();
  delete userJson.password;

  return { user: userJson, token };
};

export const getCurrentUser = async (token: string) => {
  if (!token) throw new Error("No token provided");

  const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
  const user = await User.findById(decoded.userId).lean();

  if (!user) throw new Error("User not found");

  return user;
};

const generateToken = (userId: string) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
};
