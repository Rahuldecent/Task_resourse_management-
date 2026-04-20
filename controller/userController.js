const userService = require('../service/user.service')
const { ApiResponse } = require('../utils/ApiResponse')


exports.createUser = async(req, res, next) => {
    try {
        const data = req.body
        const newUser = await userService.registerUser(data)
        return res.status(201).json(new ApiResponse(201, "User created successfully", newUser))
    } catch (error) {
        next(error)
    }
}

exports.loginUser = async(req, res, next) => {
    try {
        const data = req.body
        const newUser = await userService.loginUser(data)
        return res.status(200).json(new ApiResponse(200, "User logged in successfully", newUser))
    } catch (error) {
        next(error)
    }
}