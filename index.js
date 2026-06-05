require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.post("/users", async (req, res) => {
  const user = await User.create(req.body);

  res.json(user);
});

app.get("/users", async (req, res) => {
  const users = await User.find();

  res.json(users);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});