

const AdminRouter = require('express').Router()
const upload = require('../../config/multer')
const { createConcert, getAllConcerts, getConcertById, editConcert, deleteConcert, getAllUsers, getAllTickets, getTicketById, deleteTicketById, getActiveUsers, getusersActiveStatus, singleUser, deactivateUserAccount, activateUserAccount, deleteUserAccount } = require('../../Controlers/adminControler')
const isAdmin = require('../../middleware/isAdmin')


AdminRouter.post("/createConcert",upload.single('thumbnail'),createConcert)
AdminRouter.post("/deactivate-user-account/:id",deactivateUserAccount)
AdminRouter.post("/activate-user-account/:id",activateUserAccount)
AdminRouter.delete("/delete-user-account/:id",deleteUserAccount)
AdminRouter.get("/getAllConcerts",getAllConcerts)
AdminRouter.get("/singleConcert/:id",getConcertById)
AdminRouter.get("/getAllTickets",getAllTickets)
AdminRouter.get("/getSingleTicket/:id",getTicketById)
AdminRouter.put("/editConcert/:id",upload.single('thumbnail'),editConcert)
AdminRouter.delete("/deleteConcert/:id",deleteConcert)
AdminRouter.delete("/deleteTicket/:id",deleteTicketById)
AdminRouter.get("/getAllUsers",getAllUsers)
AdminRouter.get("/getActiveUsers",getusersActiveStatus)
AdminRouter.get("/singleuser/:id",singleUser)

module.exports = AdminRouter