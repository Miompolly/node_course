const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/carRepair2");
        console.log("Db connected");
    } catch (error) {
        console.log(error)
    }
   
}

module.exports = connectDB;



// const connectDB =  () => {
//         mongoose.connect("mongodb://127.0.0.1:27017/carRepair");
//         console.log("Db connected");
  
   
// }