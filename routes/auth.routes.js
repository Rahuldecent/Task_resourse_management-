const express = require('express');
const router = express.Router();
const userController = require('../controller/userController')
const { createUserValidator } = require('../validator/registerValidator')

router.post('/register', createUserValidator, userController.createUser)
router.post('/login', userController.loginUser)


module.exports = router;