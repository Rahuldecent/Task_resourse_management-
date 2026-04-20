const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const uploadRoutes = require("./routes/upload.routes");
const { globalErrorMiddleware } = require("./middleware/errorLog.middleware");

const app = express();

dotenv.config();

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
      },
    },
  })
);

app.use(cors());

const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 50,
  message: "Too many requests from this IP, please try again later.",
});

app.use(apiLimiter);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((e) => console.log("DB Error:", e));

app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/upload", uploadRoutes);

app.use("/uploads", express.static("uploads"));

app.use(globalErrorMiddleware);

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});