"use strict";
const https = require("https");
const express = require("express");
const helmet = require("helmet");
const fs = require("fs");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const reviewRoutes = require("./api/routes/reviewRoutes");
const recipeRoutes = require("./api/routes/recipeRoutes")

app.use(express.json());
app.use(helmet());

app.use("/reviews", reviewRoutes);
app.use("/recipe", recipeRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Server is running! Frontpage works." });
});

if (require.main === module) {

  try{
    const sslOptions = {
      key: fs.readFileSync('./key.pem'),
      cert: fs.readFileSync('./cert.pem')
    };
    https.createServer(sslOptions, app).listen(3000, () => {
      console.log(`HTTPS server running on port 3000`);
    });
 } catch(error){
  console.log(error);
 };
};

module.exports = { app };
