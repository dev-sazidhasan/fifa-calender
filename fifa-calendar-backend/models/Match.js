const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
  {
    league: String,       
    homeTeam: String,
    awayTeam: String,
    matchDate: Date,
    venue: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Match", matchSchema);