import { z } from "zod";

export const carBuildSchema = z
  .object({
    carModel: z
      .string()
      .trim()
      .min(2, "Car model must be at least 2 characters (e.g., Civic Type R)"),
    modelYear: z.coerce
      .number()
      .int("Year must be a whole number")
      .min(1950, "Model year must be 1950 or later")
      .max(2027, "Model year cannot exceed 2027"),
    ownerEmail: z
      .string()
      .trim()
      .email("Enter a valid builder email"),
    confirmEmail: z
      .string()
      .trim()
      .email("Confirm your builder email"),
    specPackage: z.enum(["stock-daily", "track-spec", "time-attack"], {
      errorMap: () => ({ message: "Choose a valid build spec" }),
    }),
    modNotes: z
      .string()
      .trim()
      .min(10, "Add at least 10 characters describing mods or setup"),
    confirmSpecs: z.literal(true, {
      errorMap: () => ({ message: "Confirm that your build specs are accurate" }),
    }),
  })
  .refine((data) => data.ownerEmail.toLowerCase() === data.confirmEmail.toLowerCase(), {
    message: "Builder emails do not match",
    path: ["confirmEmail"],
  });

export const remoteBuildSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().min(1),
  body: z.string().min(1),
});

export const remoteBuildsListSchema = z.array(remoteBuildSchema);