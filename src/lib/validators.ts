import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["STUDENT", "TEACHER", "PARENT"]).default("STUDENT"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const habitToggleSchema = z.object({
  habitId: z.string().min(1),
  day: z.string().optional(), // ISO date; defaults to today
  done: z.boolean().default(true),
});

export const submissionSchema = z.object({
  assignmentId: z.string().min(1),
  contentMd: z.string().optional(),
  fileUrl: z.string().url().optional(),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
