const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: {
    type: String,
    enum: ["RPG", "Action", "Adventure", "Strategy", "Sports","FPS"],
  },
  releaseDate: { type: Number },
  publisher: { type: mongoose.Schema.Types.ObjectId, ref: "publishers" },
});

const gameModel = mongoose.model("games", gameSchema);
module.exports = gameModel;
