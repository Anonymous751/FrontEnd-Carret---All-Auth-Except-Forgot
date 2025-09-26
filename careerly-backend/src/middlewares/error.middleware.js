// src/middlewares/error.middleware.js
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 400 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message,  // only message, no stack
  });
};