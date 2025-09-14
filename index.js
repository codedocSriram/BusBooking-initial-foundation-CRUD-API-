const express = require("express");
const db = require("./utils/dbConnection");
const busesRouter = require("./routes/busesRouter");
const bookingsRouter = require("./routes/bookingsRouter");
const paymentsRouter = require("./routes/paymentsRouter");
const usersRouter = require("./routes/usersRouteer");
const app = express();

app.use(express.json());

app.use("/api/buses", busesRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/users", usersRouter);
app.get("/", (req, res) => {
  res.send("Welcome to homePage!");
});

db
  .sync({ force: false })
  .then(() => {
    app.listen(4000, () => {
      console.log("Server is up in port 4000");
    });
  })
  .catch(err => {
    console.log(err);
  });
