
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

exports.hashPassword = async (password) => {
    try {
        const saltRound = 10;
        const hashedPassword = await bcrypt.hash(password, saltRound);
        return hashedPassword
    } catch (error) {
        console.log(error)
    }
}


exports.comparePassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword)
}

exports.generateToken = (payload, secretKey, expiresIn) => {
    return jwt.sign(payload, secretKey, { expiresIn });
}