const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);app.use(cors());

app.use((req, res, next) => {
  next();
});

app.get("/", (req, res) => {
  res.send("API Working");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/score", require("./routes/score"));
app.use("/api/draw", require("./routes/draw"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/charity", require("./routes/charity"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
