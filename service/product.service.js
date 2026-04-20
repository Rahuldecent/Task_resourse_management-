const Product = require("../models/productModel")
const { ApiError } = require("../utils/ApiError");

exports.createProduct = async (data) => {
    try {
        const isExisting = await Product.findOne({ name: data.name, isActive: true });
        if (isExisting) {
            throw new ApiError(400, "Product with this name already exists");
        }
        const product = await Product.create(data);
        return product;
    } catch (error) {
        throw error
    }
};

exports.getProducts = async (query) => {
    try {
        const {
            page = 1,
            limit = 10,
            sortBy = "createdAt",
            order = "desc",
            minPrice,
            maxPrice,
            category,
        } = query;

        const filter = {};

        if (category) filter.category = category;
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const sort = {
            [sortBy]: order === "asc" ? 1 : -1,
        };

        const skip = (page - 1) * limit;
        const activeFilter = {
            ...filter,
            isActive: true,
        };

        const [data, total] = await Promise.all([
            Product.find(activeFilter)
                .sort(sort)
                .skip(skip)
                .limit(Number(limit)),
            Product.countDocuments(activeFilter),
        ]);

        return {
            data,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
        };
    } catch (error) {
        throw error
    }

};

exports.getProductById = async (id) => {
    return await Product.findOne({ _id: id, isActive: true });
};

exports.updateProduct = async (id, data) => {
    return await Product.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProduct = async (id) => {
    return await Product.findByIdAndUpdate(id, { isActive: false }, { new: true });
};