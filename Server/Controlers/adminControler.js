const  Tickets  = require("../SchemaModel/ticketSchema");
const Concert = require("../SchemaModel/concertSchema");
const User = require("../SchemaModel/userSchema");
const cloudinary = require("../config/cloudinary")
const fs = require('fs');
const Ticket = require("../SchemaModel/ticketSchema");

// Create a new concert
const createConcert = async (req, res) => {
  try {
    const { concertName, venue, ticketPrice, availableTickets, date ,starttime ,endtime } = req.body;
     console.log("data--->", concertName, venue, ticketPrice, availableTickets, date ,starttime, endtime )
     console.log(typeof(starttime))
    if (!concertName || !venue || !ticketPrice || !availableTickets || !date || !starttime || !endtime) {
      return res.status(400).json({ message: "All fields are required" });
    }
     let thumbnailPicUrl = null;
             console.log("FILES--->",req.file)
        if (req.file) {
          // upload to cloudinary
          const result = await cloudinary.uploader.upload(req.file.path);
          thumbnailPicUrl = result.secure_url;
          console.log("PICPATH--->",thumbnailPicUrl)
          fs.unlinkSync(req.file.path);
    
        }
    const concert = new Concert ({
      concertName,
      venue,
      ticketPrice,
      availableTickets,
      thumbnail:thumbnailPicUrl,
      date,
      starttime,
      endtime
    });
    await concert.save();
    res.status(201).json({message: "Concert created successfully",concert});
  } catch (error) {
    console.error("Error creating concert:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getAllConcerts = async(req,res)=>{
    try {
        const concerts = await Concert.find()
           return  res.status(200).json({message:"Success",concerts})
    } catch (error) {
       return res.status(500).json({message:"Server Error"})
    }
}
const getConcertById = async(req,res)=>{
    try {
        const concertId = req.params.id
        const concert = await Concert.findById(concertId)
        if(!concert) return res.status(400).json({message:"error Finding Concert"})
            res.status(200).json({message:"Success",concert})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}



 const editConcert = async (req, res) => {
  try {
    const concertId = req.params.id;

   
    
let thumbnailPicUrl;
    // Handle thumbnail update
    if (req.file) {
       const result = await cloudinary.uploader.upload(req.file.path);
          thumbnailPicUrl = result.secure_url;
          console.log("PICPATH--->",thumbnailPicUrl)
          fs.unlinkSync(req.file.path);// or wherever your file is stored
    }
     const updateData = {
      concertName: req.body.concertName,
      venue: req.body.venue,
      ticketPrice: req.body.ticketPrice,
      availableTickets: req.body.availableTickets,
      date: req.body.date,
      thumbnail:thumbnailPicUrl,
      starttime: req.body.starttime,
      endtime: req.body.endtime,
    };
    console.log("Backend--->",updateData)

    const updatedConcert = await Concert.findByIdAndUpdate(concertId, updateData, { new: true });

    if (!updatedConcert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    res.status(200).json({ message: "Concert updated successfully", concert: updatedConcert });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
const deleteConcert = async(req,res)=>{
    try {
        const Id = req.params.id
         const deleteConcert = await Concert.findByIdAndDelete(Id)

         if(!deleteConcert) return res.status(400).json({message:"error deletion"})
            res.status(200).json({message:"Successfully Deleted"})

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}
const getAllUsers = async(req,res)=>{
    try {
        const user = await User.find()
        if(!user) return res.status(404).json({message:"Error Fetching Users"})
            res.status(200).json({message:"Success",user})
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}
const getAllTickets = async(req,res)=>{
  try {
    const tickets = await Tickets.find().populate('concert').populate('user')
    if(!tickets) return res.status(400).json({message:"Tickets Fetch Error"})
      res.status(200).json({message:"success",tickets})
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
}

const getTicketById = async(req,res)=>{
  try {
    const ticketId = req.params.id
    console.log("id--->",ticketId)
    const singleTicket = await Ticket.findById(ticketId).populate('concert').populate('user')
    if(!singleTicket){
      return res.status(404).json({message:"Ticket Not Found"})
    }
    res.status(200).json({message:"Success",singleTicket})
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
}
const deleteTicketById = async(req,res)=>{
  try {
    const ticketId = req.params.id
    const deleteTicket = await Ticket.findByIdAndDelete(ticketId)
    if(!deleteTicket){
      return res.status(400).json({message:"error deleting ticket"})
    }
    res.status(200).json({message:"Ticket deleted"})

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
}
const getusersActiveStatus = async(req,res)=>{
  try {
    const activeUserCount = await User.countDocuments({isActive:true})
     const inactiveUserCount = await User.countDocuments({isActive:false})
     
      res.status(200).json({message:"Success",activeUserCount,inactiveUserCount})

  } catch (error) {
     res.status(500).json({ message: "Server Error" });
  }
}
const singleUser = async(req,res)=>{
  try {
    const userId = req.params.id
    const user = await User.findById(userId)
    if(!user){
      return res.status(404).json({message:"user not found"})
    }
    res.status(200).json({message:"Success",user})
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
}


const deactivateUserAccount = async(req,res)=>{
    try {
        const userId = req.params.id
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        user.isActive = false
        await user.save()
        res.status(200).json({message:"User Account Deactivated Successfully"})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}
const activateUserAccount = async(req,res)=>{
    try {
        const userId = req.params.id
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        user.isActive = true
        await user.save()
        res.status(200).json({message:"user account Aactivated Successfully"})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}

const deleteUserAccount = async(req,res)=>{
    try {
        const userId = req.params.id
        console.log("CONTROLer",userId)
        const user = await User.findByIdAndDelete(userId)
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
        res.status(200).json({message:"User Account Deleted Successfully"})
    } catch (error) {
        res.status(500).json({message:"Server Error"})
    }
}

module.exports = { 
    createConcert ,
    getAllConcerts,
    getConcertById,
    editConcert,
    deleteConcert,
    getAllUsers,
    getAllTickets,
    getTicketById ,
    deleteTicketById,
    getusersActiveStatus,
    singleUser,
    deactivateUserAccount,
    activateUserAccount,
    deleteUserAccount
};
