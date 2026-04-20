const productService = require("../service/product.service");
const { ApiResponse } = require("../utils/ApiResponse");

exports.createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(new ApiResponse(201, "Product created successfully", product));
  } catch (err) {
    next(err);
  }
};

exports.getAllProducts = async (req, res, next) => {
  try {
    const result = await productService.getProducts(req.query);
    res.json(new ApiResponse(200, "Products retrieved successfully", result));
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.json(new ApiResponse(200, "Product retrieved successfully", product));
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(
      req.params.id,
      req.body
    );
    res.json(new ApiResponse(200, "Product updated successfully", product));
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.json(new ApiResponse(200, "Product deleted successfully"));

  } catch (err) {
    next(err);
  }
};