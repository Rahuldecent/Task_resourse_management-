const { ApiError } = require("../utils/ApiError");
const Log = require("../models/errorLogModel");

exports.globalErrorMiddleware = async (err, req, res, next) => {
  console.log(req.method, req.originalUrl, "Error:", err.message);
  const error =
    err instanceof ApiError
      ? err
      : new ApiError(
          err.statusCode || 500,
          err.message || "Internal Server Error"
        );

  try {
    const log = await Log.create({
      level: "error", 
      function_name: req.originalUrl,
      message: error.message,
      status_code: error.statusCode,
      request: {
        method: req.method,
        url: req.originalUrl,
        body: req.body,
        query: req.query,
        params: req.params,
        ip: req.ip,
      },
      error: {
        ...error.error,
        stack: error.stack,
      },
    });

    console.log("Error logged with ID:", log);
  } catch (logErr) {
    console.log("Failed to log error:", logErr);
    console.error("Log service failed:", logErr.message);
  }

  const response = {
    success: false,
    message: error.message,
  };

  if (process.env.NODE_ENV === "development") {
    response.error = error.error;
    response.stack = error.stack;
  }

  return res.status(error.statusCode).json(response);
};