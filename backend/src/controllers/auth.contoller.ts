/**
 * Controller layer
 * รับ req → validate → เรียก service → ส่ง res
 */
/**
 * Controller layer
 * รับ req → validate → เรียก service → ส่ง res
 */
import type { Request, Response } from "express";

export const register = async (_req: Request, res: Response) => {
  res.json({ message: "register user" });
};

export const login = async (_req: Request, res: Response) => {
  res.json({ message: "login user" });
};
