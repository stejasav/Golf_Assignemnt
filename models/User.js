const mongoose = require("mongoose");

const ScoreSchema = new mongoose.Schema({
  value: {
    type: Number,
    required: true,
    min: 1,
    max: 45,
  },
  date: {
    type: Date,
    required: true,
  },
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  subscriptionStatus: {
    type: String,
    default: "inactive",
  },
  
  charityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Charity",
  },
  charityPercentage: {
    type: Number,
    default: 10,
  },

  scores: [ScoreSchema],
});

module.exports = mongoose.model("User", UserSchema);
