const express = require("express");
const publisherModel = require("../models/publisher.model");
const gameModel = require("../models/game.model");
const requestDateMiddleware = require("../middleware/requestDateMiddleware");
const publisherRouter = express.Router();

publisherRouter.post("/add-publisher", async (req, res) => {
  try {
    let publisher = await publisherModel.create(req.body);
    res.status(201).json({ msg: "New publisher Added!!", publisher });
  } catch (error) {
    console.log(error);
    res.status(401).json({ msg: error });
  }
});

publisherRouter.get(
  "/all-publisher",
  requestDateMiddleware,
  async (req, res) => {
    try {
      const publisher = await publisherModel.find();
      res.status(201).json({
        message: "List of publisher",
        publisher,
        timeStamp: req.requestTimestamp,
      });
    } catch (error) {
      res.status(403).json({ message: "Error Loading publishers", error });
    }
  }
);

publisherRouter.get("/:publisherId/games", async (req, res) => {
  try {
    const { publisherId } = req.params;

    // Assuming `publisherId` is stored in the `publisher` field in your Game model
    const games = await gameModel.find({ publisher: publisherId });

    if (!games || games.length === 0) {
      return res
        .status(404)
        .json({ message: "No games found for this publisher" });
    }

    res.status(200).json({
      message: `Games released by publisher ${publisherId}`,
      games,
    });
  } catch (error) {
    console.error("Error retrieving games by publisher:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = publisherRouter;
