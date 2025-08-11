const express = require("express");
const gameModel = require("../models/game.model");
const requestDateMiddleware = require("../middleware/requestDateMiddleware");

const gameRouter = express.Router();

gameRouter.post("/add-game", async (req, res) => {
  try {
    const game = await gameModel.create(req.body);
    res.status(201).json({ msg: "New Game Added!!", game });
  } catch (error) {
    console.log(error);
    res.status(401).json({ msg: error });
  }
});

gameRouter.get("/all-games", requestDateMiddleware, async (req, res) => {
  try {
    const games = await gameModel.find().populate({
      path: "publisher",
      select: "name location", 
    });
    res.status(201).json({
      message: "List of games",
      games,
      timeStamp: req.requestTimestamp,
    });
  } catch (error) {
    res.status(403).json({ message: "Error Loading games", error });
  }
});

gameRouter.put("/update-game/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updatedGame = await gameModel.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    if (updatedGame) {
      console.log("Game updated successfully:", updatedGame);
      res.status(200).json({ msg: "Game updated successfully", updatedGame });
    } else {
      console.log("Game not found.");
      res.status(404).json({ msg: "Game not found" });
    }
  } catch (error) {
    console.error("Error updating Game:", error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

gameRouter.delete("/delete-game/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedGame = await gameModel.findByIdAndDelete(id);

    if (deletedGame) {
      console.log("Game deleted successfully:", deletedGame);
      res.status(200).json({ msg: "Game deleted successfully", deletedGame });
    } else {
      console.log("Game not found.");
      res.status(404).json({ msg: "Game not found" });
    }
  } catch (error) {
    console.error("Error updating Game:", error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
});

module.exports = gameRouter;
