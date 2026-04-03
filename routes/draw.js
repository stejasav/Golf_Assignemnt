//draw.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Draw = require("../models/Draw");

function generateNumbers() {
  let nums = new Set();

  while (nums.size < 5) {
    nums.add(Math.floor(Math.random() * 45) + 1);
  }

  return Array.from(nums);
}

function countMatches(userScores, drawNumbers) {
  let count = 0;

  for (let s of userScores) {
    if (drawNumbers.includes(s.value)) {
      count++;
    }
  }

  return count;
}

router.post("/run", async (req, res) => {
  try {
    const drawNumbers = generateNumbers();
    const users = await User.find();

    let winners = [];

    let match3 = [];
    let match4 = [];
    let match5 = [];

    for (let user of users) {
      if (!user.scores || user.scores.length === 0) continue;

      const matchCount = countMatches(user.scores, drawNumbers);

      if (matchCount === 3) match3.push(user._id);
      if (matchCount === 4) match4.push(user._id);
      if (matchCount === 5) match5.push(user._id);
    }

    // Prize Pool Calculation
    const totalUsers = users.length;
    const totalPool = totalUsers * 100;

    const pool5 = totalPool * 0.4;
    const pool4 = totalPool * 0.35;
    const pool3 = totalPool * 0.25;

    const prize5 = match5.length ? pool5 / match5.length : 0;
    const prize4 = match4.length ? pool4 / match4.length : 0;
    const prize3 = match3.length ? pool3 / match3.length : 0;

    const now = new Date();
    const month = now.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    const draw = new Draw({
      month,
      numbers: drawNumbers,
      totalPool, // ✅ ADD THIS
      winners: [
        ...match3.map((id) => ({ userId: id, matchCount: 3, prize: prize3 })),
        ...match4.map((id) => ({ userId: id, matchCount: 4, prize: prize4 })),
        ...match5.map((id) => ({ userId: id, matchCount: 5, prize: prize5 })),
      ],
    });

    await draw.save();

    res.json({
      numbers: drawNumbers,
      totalPool,
      winners: draw.winners,
      month: draw.month,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});

// 📜 Get all draw history
router.get("/all", async (req, res) => {
  try {
    const draws = await Draw.find().sort({ _id: -1 });
    res.json(draws);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

// 🆕 Get latest draw
router.get("/latest", async (req, res) => {
  try {
    const draw = await Draw.findOne().sort({ createdAt: -1 });

    if (!draw) {
      return res.status(404).json({ msg: "No draws found" });
    }

    res.json(draw);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
