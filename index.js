const express = require('express')
const app = express()
const cors = require("cors");
const port = 3005
const db = require('./models')
const userRouter = require("./routes/user");
const bookingRouter = require("./routes/booking");
const touristspotsRouter = require("./routes/touristspots");
const scheduleRouter = require("./routes/schedule");
const reviewRouter = require("./routes/review");

app.use(cors());

app.use(express.json());

app.use("/api/user", userRouter);

app.use("/api/booking", bookingRouter);

app.use("/api/touristspots", touristspotsRouter);

app.use("/api/schedule", scheduleRouter);

app.use("/api/review", reviewRouter);

db.sequelize.sync().then(() => {
app.listen(port, () => {
  console.log(`server running at http://localhost:${port}`)
})
})