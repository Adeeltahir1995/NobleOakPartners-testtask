import type { ErrorRequestHandler } from "express"
import { ZodError } from "zod"
import { ApiError, mapZodError } from "./api-error.js"

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ApiError) {
    res.status(error.statusCode).json({
      error: {
        message: error.message,
        details: error.details,
      },
    })
    return
  }

  if (error instanceof ZodError) {
    res.status(400).json({
      error: {
        message: "Validation failed.",
        details: mapZodError(error),
      },
    })
    return
  }

  console.error(error)
  res.status(500).json({
    error: {
      message: "Something went wrong.",
    },
  })
}
