import { Request, Response, NextFunction } from "express";
import * as AuthService from "./services";
import { RegisterInput, LoginInput } from "@repo/validators";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await AuthService.registerUser(req.body as RegisterInput);

    setAuthCookie(res, token);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await AuthService.loginUser(req.body as LoginInput);

    setAuthCookie(res, token);

    res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await AuthService.getCurrentUser(req.cookies.token);
    res.json({ user });
  } catch (error) {
    res.status(401).json({ message: "Not authenticated" });
  }
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie("token", {
    domain: process.env.COOKIE_DOMAIN || "localhost",
    path: "/",
  });
  res.json({ message: "Logged out successfully" });
};

const setAuthCookie = (res: Response, token: string) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    domain: process.env.COOKIE_DOMAIN || "localhost",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};
