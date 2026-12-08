import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),

  email: z.string().trim().email().max(254),

  password: z.string().min(12).max(128),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(80),

  email: z.string().trim().email().max(254),

  password: z.string().min(12).max(128),

  role: z.enum(["viewer", "developer", "admin"])
    .default("viewer"),
});

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),

  role: z.enum(["viewer", "developer", "admin"]).optional(),
}).strict().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided" }
);