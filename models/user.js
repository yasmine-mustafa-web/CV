const mongoose = require('mongoose');
const { type } = require('node:os');
const {Schema} = mongoose;
const userSchema= new Schema({
    email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }
})
module.exports = mongoose.model('User', userSchema );