import { z } from "zod";

export const QUALIFICATIONS = [
  "10+2 / Intermediate (Science)",
  "10+2 / Intermediate (Other stream)",
  "Graduate",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter the student's full name")
    .max(80, "Name is too long"),
  fatherName: z
    .string()
    .trim()
    .min(2, "Please enter the father's name")
    .max(80, "Name is too long"),
  mobile: z
    .string()
    .trim()
    .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .union([z.string().trim().email("Enter a valid email address"), z.literal("")])
    .optional()
    .transform((value) => value ?? ""),
  qualification: z.string().trim().min(1, "Select your highest qualification").max(80),
  course: z.string().trim().min(1, "Select a course").max(80),
  address: z
    .string()
    .trim()
    .min(8, "Please enter your full address")
    .max(240, "Address is too long"),
  message: z.string().trim().max(1000, "Message is too long").optional().default(""),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const emptyEnquiry: EnquiryFormValues = {
  name: "",
  fatherName: "",
  mobile: "",
  email: "",
  qualification: "",
  course: "Diploma in Pharmacy (D.Pharm)",
  address: "",
  message: "",
};

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
