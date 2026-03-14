import * as yup from "yup";

/* =======================
   Screen Create Schema
======================= */

export const screenSchemaValidation = yup.object({

  theatreId: yup
    .string()
    .required("Theatre ID is required"),

  name: yup
    .string()
    .trim()
    .min(2, "Screen name must be at least 2 characters")
    .required("Screen name is required"),

  totalSeats: yup
    .number()
    .typeError("Total seats must be a number")
    .positive("Total seats must be positive")
    .integer("Total seats must be an integer")
    .required("Total seats is required"),

});

export const validateScreen = (schema) => async (req, res, next) => {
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