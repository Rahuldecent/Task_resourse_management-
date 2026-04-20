
const bcrypt = require('bcrypt')
const User = require("../models/userModel");
const { hashPassword, generateToken } = require("../utils/auth");
const { ApiError } = require('../utils/ApiError')
const jwt = require('jsonwebtoken')

exports.registerUser = async (data) => {
    try {
        const { email, password, name } = data
        if (!email || !password || !name) {
            throw new ApiError(400, "Name, email and password are required")
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new ApiError(409, "User with this email already exists");
        }
        const hashedPassword = await hashPassword(password);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })
        return newUser
    } catch (error) {
        throw error
    }
}

exports.loginUser = async (data) => {
    try {
        const { email, password } = data
        if (!email || !password) {
            throw new ApiError(400, "Email and password are required")
        }
        const user = await User.findOne({ email });
        if (!user) {
            throw new ApiError(404, "User not found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new ApiError(401, "Invalid password");
        }
        const token = await generateToken({ id: user._id, email: user.email }, process.env.SECRET_KEY, "1h")

        
        return { token, user: { id: user._id, name: user.name, email: user.email } }
    } catch (error) {
        throw error
    }
}