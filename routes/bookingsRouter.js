const express = require("express");
const bookingsController = require("../controller/bookingsController");

const bookingsRouter = express.Router();

bookingsRouter.post("/add", bookingsController.addNewBooking);
bookingsRouter.get("/all", bookingsController.getAllBookings);
bookingsRouter.get("/:id", bookingsController.getSingleBooking);
bookingsRouter.put("/update/:id", bookingsController.updateBooking);
bookingsRouter.delete("/delete/:id", bookingsController.deleteBooking);

module.exports = bookingsRouter;
