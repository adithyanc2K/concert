const Concert = require("../SchemaModel/concertSchema");
const Ticket = require("../SchemaModel/ticketSchema");
const User = require("../SchemaModel/userSchema");

const bookTicket = async (req, res) => {
  try {
    const userId = req.user.id;
    const concertId = req.params.id;
    const ticketCount = parseInt(req.body.ticketCount);

    if (!ticketCount || isNaN(ticketCount) || ticketCount < 1) {
      return res.status(400).json({ message: "Invalid ticket count" });
    }

    const existingBooking = await Ticket.findOne({ user: userId, concert: concertId });
    const concert = await Concert.findById(concertId);
    const user = await User.findById(userId);

    if (!concert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    if (concert.availableTickets < ticketCount) {
      return res.status(400).json({ message: "Not enough tickets available" });
    }

    let bookedTicket;

    if (existingBooking) {
      // check limit (max 3 tickets per concert)
      if (existingBooking.ticket + ticketCount > 3) {
        return res.status(400).json({ message: "You can only book up to 3 tickets per concert!" });
      }

      existingBooking.ticket += ticketCount;
      bookedTicket = await existingBooking.save();
    } else {
      if (ticketCount > 3) {
        return res.status(400).json({ message: "You can only book up to 3 tickets per concert!" });
      }

      const newTicket = new Ticket({
        user: userId,
        concert: concertId,
        ticket: ticketCount
      });

      bookedTicket = await newTicket.save();

      // link ticket to user
      user.tickets.push(bookedTicket._id);
      await user.save();
    }

    // reduce available tickets
    concert.availableTickets -= ticketCount;
    await concert.save();

    return res.status(200).json({
      message: "Tickets booked successfully",
      ticket: bookedTicket
    });

  } catch (error) {
    console.error("Ticket booking error:", error);
    return res.status(500).json({ message: "Tickets Booking Error" });
  }
};

module.exports = { bookTicket };
