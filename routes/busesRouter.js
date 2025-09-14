const express = require("express");
const busesController = require("../controller/busesController");
const busesRouter = express.Router();

busesRouter.post("/add", busesController.addNewBus);
busesRouter.get("/all", busesController.getAllBuses);
busesRouter.get("/:id", busesController.getSingleBus);
busesRouter.put("/update/:id", busesController.updateBus);
busesRouter.delete("/delete/:id", busesController.deleteBus);
module.exports = busesRouter;
