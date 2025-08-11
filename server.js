const express = require("express");
const connectToDB = require("./config/mongoDB.config");
const gameRouter = require("./routes/game.routes");
const publisherRouter = require("./routes/publisher.routes");
const app = express();
const PORT = 3000;

connectToDB();

app.get("/", (req, res) => {
  res.json({ message: "Server working fine!!!" });
});

app.use(express.json());

app.use("/games", gameRouter);
app.use("/publishers", publisherRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
