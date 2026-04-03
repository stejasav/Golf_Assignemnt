//score.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

router.post("/add", auth, async (req, res) => {
  try {
    const { value, date } = req.body;

    if (!value || !date) {
      return res.status(400).json({ msg: "Value and date required" });
    }
    if (value < 1 || value > 45) {
      return res.status(400).json({ msg: "Score must be 1-45" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.subscriptionStatus !== "active") {
      return res.status(403).json({
        msg: "Subscription required to add scores",
      });
    }

    user.scores.push({ value, date });

    if (user.scores.length > 5) {
      user.scores.shift();
    }

    await user.save();

    res.json({
      msg: "Score added",
      scores: user.scores,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.scores);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
