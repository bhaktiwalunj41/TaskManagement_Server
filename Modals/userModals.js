const { timeStamp } = require('console')
const mongoose = require('mongoose')
const UserSchema = mongoose.Schema({
    name:{type:String ,require:true},
    email:{type:String,require:true},
    password:{type:String,require:true},
    role:{type:String, enum:['admin','member'],default:'member'},
    avatar:{type:String}
    },{timeStamp:true})

module.exports= mongoose.model('User',UserSchema)

