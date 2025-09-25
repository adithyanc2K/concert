const { signupUser, userLogin, userlogout, getConcerts, getConcertById, bookTickets, getUserById, changePassword, deactivateAccount, checkUserStatus, sortByDate, sortByPrice, getSingleTicket } = require("../../Controlers/userControler")

const UserRouter = require('express').Router()
const upload = require('../../config/multer')
const isUser = require('../../middleware/isUser')


UserRouter.post("/signupUser",upload.single('profilepic'),signupUser)
UserRouter.post("/userlogin",userLogin)
UserRouter.get("/userlogout",userlogout)
UserRouter.get("/getConcerts",getConcerts)

UserRouter.get("/getsortedbydate",sortByDate)
UserRouter.get("/getsortedbyprice",sortByPrice)
UserRouter.get("/singleTicket/:id",getSingleTicket)
UserRouter.get("/concert/:id",getConcertById)
UserRouter.get("/singleUser/:userId",getUserById)
UserRouter.post("/user/profile/settings/changepassword/:userId",changePassword)
UserRouter.post("/user/profile/settings/deactivate-Account/:userId",deactivateAccount)
UserRouter.get("/user/check-user-status/:userId",checkUserStatus)

module.exports = UserRouter