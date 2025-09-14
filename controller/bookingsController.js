const Bookings = require("../models/bookings");

const addNewBooking = async (req, res) => {
  try {
    const { busnumber, seatnumber } = req.body;
    await Bookings.create({
      busnumber: busnumber,
      seatnumber: seatnumber
    });
    console.log("Booking added successfully!");
    res.status(201).send(`Booking added successfully!`);
    res.end();
  } catch (error) {
    console.log("Internal error occured: " + error);
    res.status(500).send("Internal error occured: " + error);
    res.end();
  }
};

const getAllBookings = async (req, res) => {
  try {
    const allBookings = await Bookings.findAll();
    if (JSON.stringify(allBookings) === "[]") {
      console.log("Bookings table empty");
      res.status(404).send("Bookings table empty");
      res.end();
      return;
    }
    console.log(allBookings);
    res.status(200).json(allBookings);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const getSingleBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Bookings.findByPk(id);
    if (booking === null) {
      console.log(`Booking with id:${id} not found`);
      res.status(404).send(`Booking with id:${id} not found`);
      res.end();
      return;
    }
    console.log(booking);
    res.status(200).json(booking);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { busnumber, seatnumber } = req.body;
    const booking = await Bookings.findByPk(id);
    if (booking === null) {
      console.log(`Booking with id:${id} not found`);
      res.status(404).send(`Booking with id:${id} not found`);
      res.end();
      return;
    }
    booking.busnumber = busnumber;
    booking.seatnumber = seatnumber;
    booking.save();
    console.log(`Booking with id:${id} updated`);
    res.status(201).send(`Booking with id:${id} updated`);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Bookings.destroy({
      where: {
        id: id
      }
    });
    console.log(booking);
    if (booking === 0) {
      console.log(`Booking with id:${id} not found`);
      res.status(404).send(`Booking with id:${id} not found`);
      res.end();
      return;
    }
    console.log(`Booking with id:${id} deleted`);
    res.status(201).send(`Booking with id:${id} deleted`);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

module.exports = {
  addNewBooking,
  getAllBookings,
  getSingleBooking,
  updateBooking,
  deleteBooking
};
