import * as yup from "yup";

/* =======================
   Show Create Schema
======================= */

export const showSchemaValidation = yup.object({

  movieId: yup
    .string()
    .required("Movie ID is required"),

  theatreId: yup
    .string()
    .required("Theatre ID is required"),

  screenId: yup
    .string()
    .required("Screen ID is required"),

  bookedSeats: yup
    .array()
    .of(
      yup
        .number()
        .typeError("Seat number must be a number")
        .integer("Seat must be an integer")
    )
    .default([]),

  showTime: yup
    .date()
    .typeError("Show time must be a valid date")
    .required("Show time is required"),

  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be positive")
    .required("Price is required")

});

export const validateShow = (schema) => async (req, res, next) => {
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