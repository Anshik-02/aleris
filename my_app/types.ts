import { z } from "zod";

export const heartSchema = z.object({
  age: z
    .number({message:"*Age is required"})
    .min(28,{message:"Age must be atleast 28"})
    .max(77,{message:"Age must be below 77"}),

  sex: z.enum(["Male", "Female"],{error: () => ({message:"*Sex is required"})}).refine((val) => !!val, {
    message: "Sex is required",
  }),

  cp: z.enum([
    "typical angina",
    "atypical angina",
    "non-anginal pain",
    "asymptomatic",
  ], {error: () => ({message:"*Chest pain is required"})}).refine((val) => !!val, {
    message: "*Chest pain type is required",
  }),

  trestbps: z
    .number({ message: "*Resting BP is required" })
    .min(80, { message: "Resting BP must be at least 80" })
    .max(220, { message: "Resting BP cannot exceed 220" }),

  chol: z
    .number({ message: "*Cholesterol is required" })
    .min(100, { message: "Cholesterol must be at least 100" })
    .max(600, { message: "Cholesterol cannot exceed 600" }),

  fbs: z.enum(["TRUE", "FALSE"],{error: () => ({message:"*fbs is required"})}).refine((val) => !!val, {
    message: "Fasting blood sugar is required",
  }),

  restecg: z
    .enum(["normal", "st-t abnormality", "lv hypertrophy"],{error: () => ({message:"*restecg is required"})})
    .refine((val) => !!val, {
      message: "*Resting ECG is required",
    }),

  thalch: z
    .number({ message: "*Max heart rate is required" })
    .min(60, { message: "Max heart rate must be at least 60" })
    .max(220, { message: "Max heart rate cannot exceed 220" }),

  exang: z.enum(["TRUE", "FALSE"],{error: () => ({message:"*exang is required"})}).refine((val) => !!val, {
    message: "*exang is required",
  }),

  oldpeak: z
    .number({ message: "*ST depression is required" })
    .min(0, { message: "ST depression must be at least 0.0" })
    .max(6.5, { message: "ST depression cannot exceed 6.5" }),

  slope: z.enum(["upsloping", "flat", "downsloping"],{error: () => ({message:"*slope is required"})}).refine((val) => !!val, {
    message: "Slope is required",
  }),

  ca: z
    .number({ message: "*CA is required" })
    .min(0, { message: "Must be between 0–3" })
    .max(3, { message: "Must be between 0–3" }),

  thal: z
    .enum(["normal", "fixed defect", "reversible defect"],{error: () => ({message:"*Thal is required"})})
    .refine((val) => !!val, {
      message: "Thal is required",
    }),
});





export const kidneySchema = z.object({
  age: z
    .number({ message: "*Age is required" })
    .min(1, { message: "Age cannot be 0" })
    .max(120, { message: "Enter a valid age" }),

  sex: z.enum(["Male", "Female"], { error: () => ({ message: "*Gender is required" }) })
    .refine((val) => !!val, { message: "*Gender is required" }),

  bp: z
    .number({ message: "*Blood Pressure is required" })
    .min(60, { message: "BP must be realistic" })
    .max(200, { message: "BP too high" }),

  htn: z.enum(["Yes", "No"], { error: () => ({ message: "*Hypertension is required" }) })
    .refine((val) => !!val, { message: "*Hypertension is required" }),

  sg: z
    .number({ message: "*Specific Gravity is required" })
    .min(1.000, { message: "Too low" })
    .max(1.050, { message: "Too high" }),

  al: z
    .number({ message: "*Albumin is required" })
    .min(0, { message: "Min is 0" })
    .max(5, { message: "Max is 5" }),

  bgr: z
    .number({ message: "*Blood Glucose is required" })
    .min(0, { message: "Value too low" })
    .max(400, { message: "Value too high" }),

  bu: z
    .number({ message: "*Blood Urea is required" })
    .min(0, { message: "Value too low" })
    .max(200, { message: "Value too high" }),

  sc: z
    .number({ message: "*Serum Creatinine is required" })
    .min(0, { message: "Value too low" })
    .max(15, { message: "Value too high" }),

  hemo: z
    .number({ message: "*Hemoglobin is required" })
    .min(0, { message: "Value too low" })
    .max(20, { message: "Value too high" }),

  pcv: z
    .number({ message: "*Packed Cell Volume is required" })
    .min(0, { message: "Should be at least 0%" })
    .max(100, { message: "Should be at most 100%" }),

  dm: z.enum(["Yes", "No"], { error: () => ({ message: "*Diabetes status is required" }) })
    .refine((val) => !!val, { message: "*Diabetes status is required" }),

  cad: z.enum(["Yes", "No"], { error: () => ({ message: "*CAD status is required" }) })
    .refine((val) => !!val, { message: "*CAD status is required" }),
});

export type KidneyForm = z.infer<typeof kidneySchema>;


export type HeartForm = z.infer<typeof heartSchema>;
