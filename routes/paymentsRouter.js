const express = require("express");
const paymentsController = require("../controller/paymentsController");
const paymentsRouter = express.Router();

paymentsRouter.get("/all", paymentsController.getAllPayments);
paymentsRouter.get("/:id", paymentsController.getSinglePayment);
paymentsRouter.post("/add", paymentsController.addNewPayment);
paymentsRouter.put("/update/:id", paymentsController.updatePayment);
paymentsRouter.delete("/delete/:id", paymentsController.deletePayment);
module.exports = paymentsRouter;
