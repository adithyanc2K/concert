const mongoose = require('mongoose')

const concertSchema = new mongoose.Schema({
    concertName:{
        type:String,
        required:true,
        trim:true
    },
    venue:{
        type:String,
        required:true,
        trim:true
    },
    duration:{
        type:Number
    },
    ticketPrice:{
        type:Number,
        required:true
    },
    availableTickets:{
        type:Number,
        required:true
    },
    thumbnail:{
        type:String,
        default:"https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg"
    },
    date:{
        type:Date,
        required:true
    },
    starttime:{
        type:String,
        required:true
    },
    endtime:{
        type:String,
        required:true
    },tickets:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Ticket"
    }],
})
 function calculateDuration(starting,ending){
    const [ST,stMIN  = 0] = starting.split(":").map(Number)
    const [ET, etMIN = 0] = ending.split(":").map(Number)
    let start = ST * 60 + stMIN 
    let end   = ET * 60 + etMIN
        let duration = end - start
        if(duration <0) duration += 24 * 60
        let Duration
        return  Duration = Math.floor(duration/60)
}

concertSchema.pre('save',function(next){
    this.duration = calculateDuration(this.starttime,this.endtime)
    next()
})
const Concert = mongoose.model("Concert",concertSchema)
module.exports =  Concert