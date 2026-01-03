const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  publishedYear: { type: Number, required: true, min: 2016 }, // only books after 2015
  availableCopies: { type: Number, required: true, min: 0 }   // no negative copies
});

module.exports = mongoose.model("Book", bookSchema);