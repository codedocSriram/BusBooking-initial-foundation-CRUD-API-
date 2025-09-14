const Buses = require("../models/buses");

const addNewBus = async (req, res) => {
  try {
    const { busnumber, totalseats, availableseats } = req.body;
    await Buses.create({
      busnumber: busnumber,
      totalseats: totalseats,
      availableseats: availableseats
    });

    res
      .status(201)
      .send(
        `Bus with busnumber ${busnumber} has been added to table Successfully!`
      );
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
    res.end();
  }
};

const getAllBuses = async (req, res) => {
  try {
    const buses = await Buses.findAll();
    if (JSON.stringify(buses) === "[]") {
      console.log("Busses table is empty");
      res.status(404).send("Buses table is empty");
      res.end();
      return;
    }
    console.log(buses);
    res.status(200).json(buses);
    res.end();
  } catch (error) {
    console.log(error);
    res.status(500).send("Ann error occured: " + error);
    res.end();
  }
};

const getSingleBus = async (req, res) => {
  try {
    const { id } = req.params;
    const singleBus = await Buses.findByPk(id);
    if (singleBus === null) {
      console.log(`No bus with id:${id} is present`);
      res.status(404).send(`No bus with id:${id} is present`);
      res.end();
      return;
    }
    console.log(singleBus);
    res.status(200).json(singleBus);
    res.end();
  } catch (error) {
    console.log(error);
    res.status(500).send("Ann error occured: " + error);
    res.end();
  }
};

const updateBus = async (req, res) => {
  try {
    const { id } = req.params;
    const { busnumber, totalseats, availableseats } = req.body;
    const bus = await Buses.findByPk(id);
    if (bus === null) {
      console.log(`No bus with id:${id} is present`);
      res.status(404).send(`No bus with id:${id} is present`);
      res.end();
      return;
    }
    bus.busnumber = busnumber;
    (bus.totalseats = totalseats), (bus.availableseats = availableseats);
    await bus.save();
    console.log(`Bus with id:${id} updated successfully!`);
    res.status(200).send(`Bus with id:${id} updated successfully!`);
  } catch (error) {
    console.log(error);
    res.status(500).send("Ann error occured: " + error);
    res.end();
  }
};

const deleteBus = async (req, res) => {
  try {
    const { id } = req.params;
    const bus = await Buses.findByPk(id);
    if (bus === 0) {
      console.log(`No bus with id:${id} is present`);
      res.status(404).send(`No bus with id:${id} is present`);
      res.end();
      return;
    }
    bus.destroy();
    console.log("Deletion successful!!");
    res.status(200).send(`Deletion successfull!`);
  } catch (error) {
    console.log(error);
    res.status(500).send("Ann error occured: " + error);
    res.end();
  }
};

module.exports = {
  addNewBus,
  getAllBuses,
  getSingleBus,
  updateBus,
  deleteBus
};
