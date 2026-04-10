const express = require('express')
const carRegister = require('../controllers/carController')

const carRouter = express.Router();

carRouter.post('/insert', carRegister);

module.exports = carRouter;
