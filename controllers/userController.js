const mongoose = require('mongoose');
const User = require('../models/userModel');

const UserRegister = async (req, res) => {
    
    const { first_name, last_name, email, password } = req.body;
    const newUser = await User.create({ first_name, last_name, email, password } );
    res.status(200).json({
        message: "User Created",
        User: newUser
    });   
    
}




const getUsers = async (req,res) => {
    const users = await User.find()
    res.status(200).json(users)
}

module.exports = { UserRegister, getUsers };
