const mongoose = require('mongoose')
const Car = require('../models/carModel')

const carRegister = async (req,res) => {
    const { plateNumber, type, model, ManufacturingYear, driverPhone, MechanicName } = req.body;

    const newCar = await Car.create({ plateNumber, type, model, ManufacturingYear, driverPhone, MechanicName });

    res.status(200).json({message:'carinserted successfully!',Car:newCar})
}

module.exports = carRegister;