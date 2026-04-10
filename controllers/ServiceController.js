const mongoose = require('mongoose');
const Service = require('../models/carService');


const ServiceRegister = async (req, res) => {

    const { ServiceCode, ServiceName, ServicePrice } = req.body;

    const newService = await Service.create({ ServiceCode, ServiceName, ServicePrice });
    
    res.status(200).json({
        message: "Service created",
        Service:newService

    })
    
}


//get all services

const getAllServices = async (req,res) => {
    const services = await Service.find();
    res.status(201).json({
        message: "Service retrieved",
        services:services
    })
}


const getSingleService = async (req, res) => {
    // const service = await Service.findById(req.params.id)

    const service = await Service.findOne({ _id: req.params.id })
    

    res.status(200).json(service);


}
 
const deleteService = async(req, res)=> {
    const service = await Service.findById(req.params.id)

    if (!service)
    {
        res.status(400).json({ message: "Service not found" });
    }
    await service.deleteOne();

    res.status(200).json({ message: "Service was deleted" });
    
}

module.exports = {ServiceRegister, getAllServices,getSingleService,deleteService};