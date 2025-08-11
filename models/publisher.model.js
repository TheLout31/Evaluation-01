const mongoose = require("mongoose");

const publisherSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  location: { type: String },
  yearEstablished: { type: Number, default: 1950 },
});

const publisherModel = mongoose.model("publishers", publisherSchema);
module.exports = publisherModel;
