const mongoose = require("mongoose");

const CharitySchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
});

module.exports = mongoose.model("Charity", CharitySchema);
