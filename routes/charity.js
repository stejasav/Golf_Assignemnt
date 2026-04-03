//charity.js
const express = require("express");
const router = express.Router();
const Charity = require("../models/Charity");
const User = require("../models/User");
const auth = require("../middleware/auth");

router.post("/add", async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const charity = new Charity({
      name,
      description,
    });

    await charity.save();

    res.json(charity);
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});

router.get("/", async (req, res) => {
  try {
    const charities = await Charity.find();
    res.json(charities);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

router.post("/select", auth, async (req, res) => {
  try {
    const { charityId, percentage } = req.body;

    if (!charityId || !percentage) {
      return res.status(400).json({ msg: "Missing data" });
    }

    if (percentage < 10) {
      return res.status(400).json({ msg: "Minimum 10%" });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (user.subscriptionStatus !== "active") {
      return res.status(403).json({
        msg: "Subscription required to select charity",
      });
    }

    user.charityId = charityId;
    user.charityPercentage = percentage;

    await user.save();

    res.json({
      msg: "Charity selected successfully",
      charityId,
      percentage,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
