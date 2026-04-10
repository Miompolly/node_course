const express = require('express');
const {UserRegister, getUsers} = require('../controllers/userController');
const UserRouter = express.Router();


UserRouter.post('/register', UserRegister);
UserRouter.get('/list', getUsers);

module.exports = UserRouter;