const { bookTicket } = require('../../Controlers/ticketControler')
const auth = require('../../middleware/isUser')

const TicketRouter = require('express').Router()

TicketRouter.post('/bookTickets/:id',auth,bookTicket)

module.exports = {
    TicketRouter
}