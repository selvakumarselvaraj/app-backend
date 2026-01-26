'use strict';
process.env.NODE_ENV = process.env.NODE_ENV || "development";
const dotenv = require("dotenv");
const express = require("express");
const config = require(`./config/${process.env.NODE_ENV}.js`);
const util = require("./app/utils/common-utils");
const mongoose = require("./config/mongoose");

const app = express();
dotenv.config();
mongoose.connectDB(config);
const port = process.env.PORT || config.PORT;

app.use(express.json());
util.walkRoutes(__dirname + '/app/routes', app, /\*.routes.js/);

app.get("/", (req, res) => {
    res.send(`Server is running in ${process.env.NODE_ENV} mode`)
})

app.listen(port, () => {
    console.log("Backend is running on ", port);
})
