const Payments = require("../models/payments");

const addNewPayment = async (req, res) => {
  try {
    const { amountpaid, paymentstatus } = req.body;
    await Payments.create({
      amountpaid: amountpaid,
      paymentstatus: paymentstatus
    });
    console.log("Payment added successfully!");
    res.status(201).send(`Payment added successfully!`);
    res.end();
  } catch (error) {
    console.log("Internal error occured: " + error);
    res.status(500).send("Internal error occured: " + error);
    res.end();
  }
};

const getAllPayments = async (req, res) => {
  try {
    const allPayments = await Payments.findAll();
    if (JSON.stringify(allPayments) === "[]") {
      console.log("Payments table empty");
      res.status(404).send("Payments table empty");
      res.end();
      return;
    }
    console.log(allPayments);
    res.status(200).json(allPayments);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const getSinglePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payments.findByPk(id);
    if (payment === null) {
      console.log(`Payment wiht id:${id} not available`);
      res.status(404).send(`Payment wiht id:${id} not available`);
      res.end();
      return;
    }
    console.log(payment);
    res.status(200).json(payment);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const updatePayment = async (req, res) => {
  try {
    const { amountpaid, paymentstatus } = req.body;
    const { id } = req.params;
    const payment = await Payments.findByPk(id);
    if (payment === null) {
      console.log(`Payment wiht id:${id} not available`);
      res.status(404).send(`Payment wiht id:${id} not available`);
      res.end();
      return;
    }
    payment.amountpaid = amountpaid;
    payment.paymentstatus = paymentstatus;
    payment.save();
    console.log(`Payment for id:${id} successfully updated!`);
    res.status(200).send(`Payment for id:${id} successfully updated!`);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payments.destroy({
      where: {
        id: id
      }
    });
    // console.log(payment);
    if (payment === 0) {
      console.log(`Payment with id:${id} not found`);
      res.status(404).send(`Payment with id:${id} not found`);
      res.end();
      return;
    }
    console.log(`Payment with id:${id} deleted`);
    res.status(201).send(`Payment with id:${id} deleted`);
    res.end();
  } catch (error) {
    console.log("An error has been occured: " + error);
    res.status(500).send("An error has been occured: " + error);
    res.end();
  }
};

module.exports = {
  addNewPayment,
  getAllPayments,
  getSinglePayment,
  updatePayment,
  deletePayment
};
