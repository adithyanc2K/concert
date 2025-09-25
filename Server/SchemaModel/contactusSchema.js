const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true
    },
    email:{
        type:String,
        trim:true
    },
    message:{
        type:String,
        trim:true
    },
    createdAt:{
        type:Date,
        default: new Date()
    }
})
const Contact = mongoose.model('Contact',contactSchema)

module.exports = Contact;