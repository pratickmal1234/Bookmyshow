import * as yup from "yup";

/* =======================
   Movie Create Schema
======================= */

export const movieSchemaValidation = yup.object({

  title: yup
    .string()
    .trim()
    .min(2, "Movie title must be at least 2 characters")
    .required("Movie title is required"),

  description: yup
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .required("Description is required"),

  duration: yup
    .number()
    .typeError("Duration must be a number")
    .positive("Duration must be a positive number")
    .required("Duration is required"),

  language: yup
    .string()
    .trim()
    .required("Language is required"),

  genre: yup
    .string()
    // .of(yup.string())
    .min(1, "At least one genre is required")
    .required("Genre is required"),

  releaseDate: yup
    .date()
    .typeError("Release date must be a valid date")
    .required("Release date is required"),

  status: yup
    .string()
    .oneOf(["active", "inactive"])
    .default("active"),

});


export const validateMovie = (schema) => async (req, res, next) => {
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