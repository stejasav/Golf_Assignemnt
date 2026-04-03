const mongoose = require("mongoose");

const DrawSchema = new mongoose.Schema(
  {
    month: String,
    numbers: [Number],

    totalPool: {
      type: Number,
      default: 0,
    },

    winners: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        matchCount: Number,
        prize: Number,
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Draw", DrawSchema);
