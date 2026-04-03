//dashboard.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Draw = require("../models/Draw");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("charityId");

    const draws = await Draw.find({
      "winners.userId": user._id,
    });

    let totalWon = 0;
    let winnings = [];

    for (let draw of draws) {
      for (let w of draw.winners) {
        if (w.userId.toString() === user._id.toString()) {
          totalWon += w.prize;

          winnings.push({
            month: draw.month,
            matchCount: w.matchCount,
            prize: w.prize,
          });
        }
      }
    }

    res.json({
      user: {
        name: user.name,
        email: user.email,
        subscriptionStatus: user.subscriptionStatus,
      },
      scores: user.scores,
      winnings,
      totalWon,
      charity: user.charityId,
      charityPercentage: user.charityPercentage,
    });
  } catch (err) {
    console.log("DASHBOARD ERROR:", err);
    res.status(500).send(err.message);
  }
});

module.exports = router;
