const mango = require("mongoose");
const schemsbook = new mango.Schema({
  title: {type: String, required:true},
  price: {type: Number, required:true},
  imageUrl: {type: String, required:true},
});

const bk = mango.model("Books", schemsbook);
module.exports = bk;