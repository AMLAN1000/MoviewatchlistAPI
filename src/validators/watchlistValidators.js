import { z } from "zod";

export const addToWatchlistSchema = z.object({
  movieId: z.string().uuid({ message: "movieId must be a valid UUID" }),
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      errorMap: () => ({ message: "Invalid status value" }),
    })
    .optional(),
  rating: z
    .number({ invalid_type_error: "rating must be a number" })
    .int("rating must be an integer")
    .min(1, "rating must be at least 1")
    .max(10, "rating cannot be more than 10")
    .optional(),
  notes: z.string().max(500, "notes cannot exceed 500 characters").optional(),
});
