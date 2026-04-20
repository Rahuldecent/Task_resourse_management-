class ApiError extends Error {
  constructor(statusCode, payload) {
    super(payload?.message || payload || "API_ERROR");

    this.statusCode = statusCode;
    // console.log("payloaderror",payload)

    this.error = {
      code: payload?.error?.code || payload ||  "INTERNAL_ERROR",
      source: payload?.error?.source || "SYSTEM",
      details: payload?.error?.details || null,
      stack: this.stack,
    };
  }
}


module.exports = { ApiError};
