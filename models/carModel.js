const mongoose = require('mongoose')
const carSchema = new mongoose.Schema({
    plateNumber: {
        type: Number,
        required: true,
        unique: true
    },
    type: {
        type: String,
        required: true,

    },
    model: {
        type: String,
        required: true,

    },
    ManufacturingYear: {
        type: Number,
        required: true
    },
    driverPhone: {
        type: Number,
        required: true,
        unique: true
    },
    MechanicName: {
        type: String,
        required: true,

    }
}, { timestamps: true })
 
const Car = mongoose.model("Car", carSchema);

module.exports = Car;