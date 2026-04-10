const express = require('express');
const {ServiceRegister,getAllServices,getSingleService,deleteService }= require('../controllers/ServiceController');

const ServiceRouter = express.Router();



ServiceRouter.post('/create', ServiceRegister);
ServiceRouter.get('/list', getAllServices);
ServiceRouter.get('/:id', getSingleService);
ServiceRouter.delete('/:id', deleteService);




module.exports = ServiceRouter;