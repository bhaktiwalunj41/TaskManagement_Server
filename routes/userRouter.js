const express = require('express')
const userController = require('../Controller/userController')
const {protect} = require("../Middleware/auth")


const router = express.Router()


router.post('/register' , userController.register)
router.post('/login', userController.login)
router.get('/getUserInfo', protect, userController.getUserInfo)


module.exports = router