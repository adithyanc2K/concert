const v1Router = require('express').Router()
const userRouter = require('../v1/userRouter');
const AdminRouter = require('./adminRouter');
const { TicketRouter } = require('./ticketRouter');

v1Router.use("/user",userRouter)
v1Router.use("/ticket",TicketRouter)
v1Router.use("/admin",AdminRouter)

module.exports = v1Router;