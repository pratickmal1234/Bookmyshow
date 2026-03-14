import * as yup from "yup";

/* =======================
   Theatre Create Schema
======================= */

export const theatreSchemaValidation = yup.object({

  name: yup
    .string()
    .trim()
    .min(2, "Theatre name must be at least 2 characters")
    .required("Theatre name is required"),

  location: yup
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters")
    .required("Location is required"),

  totalScreen: yup
    .number()
    .typeError("Total screen must be a number")
    .positive("Total screen must be a positive number")
    .integer("Total screen must be an integer")
    .required("Total screen is required")

});

export const validateTheatre = (schema) => async (req, res, next) => {
  try {

    await schema.validate(req.body, { abortEarly: false });

    next();

  } catch (error) {

    return res.status(400).json({
      success: false,
      errors: error.errors
    });

  }
};