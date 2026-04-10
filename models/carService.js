const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    ServiceCode: {
        type: String,
        required: true
    },
    ServiceName: {
        type: String,
        required: true
    },
    ServicePrice: {
        type: String,
        require: true
    }
}, { timestamps: true });


const Service = mongoose.model("Service", ServiceSchema);
module.exports = Service;