
const mongoose = require('mongoose')

const ticketSchema = new mongoose.Schema({
user:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
}],
concert:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Concert"
}],
ticket:{
    type:Number
   
},
 bookingDate:{
    type:Date,
        default:Date.now
    }

})
const Ticket = mongoose.model('Ticket',ticketSchema)
module.exports = Ticket