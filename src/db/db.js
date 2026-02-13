const mongoose = require("mongoose");

async function connectDB(){
  await mongoose.connect("mongodb+srv://yt:JT9vx0kEkqZ3mrUQ@backend-app.5ib3rad.mongodb.net/");
    console.log("connected to db");
}

module.exports = connectDB;

