const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ["info", "warn", "error"],
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: true,
    },

    route: {
      type: String,
    },

    method: {
      type: String,
    },

    statusCode: {
      type: Number,
    },

    request: {
      body: mongoose.Schema.Types.Mixed,
      query: mongoose.Schema.Types.Mixed,
      params: mongoose.Schema.Types.Mixed,
      ip: String,
    },

    error: {
      code: String,
      source: String,
      details: mongoose.Schema.Types.Mixed,
      stack: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Log", logSchema);