const express = require("express");
const app = express();
const products_route = require("./routes/products/route");
const users_route = require("./routes/users/route");
const mongoose = require("mongoose");
var cors = require("cors");
require("dotenv").config();

const PORT = 3000;
const DB = process.env.DB;
app.use(express.json());

// cors policy
const allowUrl = ["http://localhost:3000"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowUrl.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
        process.exit(1);
      }
    },
  }),
);

mongoose
  .connect(DB)
  .then(() => {
    console.log("db connected");
  })
  .catch((e) => {
    console.log(e.message);
  });


  app.get("/", (req, res) => {
  res.status(200).json({
    status: 200,
    message: "welcome to hexa_shop",
  });
});

// routes
app.use("/api/v1/auth", users_route);
app.use("/api/v1/products", products_route);

// invalid route
app.use((req, res) => {
  res.status(500).json({
    status_code: 500,
    message: "invalid route",
    data: null,
  });
});

// async_wrapper
app.use((err, req, res, next) => {
  res.status(500).json({
    status_code: 500,
    message: err.message || "something went wrong",
  });
});

// app.listen(PORT, () => {
//   console.log("server is running on" + PORT);
// });

module.exports = app;
