const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MonUrl);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB Error", error.message);
  }
};
//"mongodb+srv://rana_aryan_piyushkumar:rana_aryan_piyushkumar@project1book.1bnzuez.mongodb.net/?appName=Project1book"
module.exports = connectDB;