// Remove this import
// import { object } from "zod";

export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const formatted = result.error.format();
      const flatErrors = Object.values(formatted) // Use Object.values instead of object.values
        .flat()
        .filter(Boolean)
        .map((err) => err._errors)
        .flat();
      console.log(flatErrors);

      return res.status(400).json({ message: flatErrors.join(", ") });
    }
    next();
  };
};