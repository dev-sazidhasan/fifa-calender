const Match = require("../models/Match");

// GET all matches
exports.getMatches = async (req, res) => {
  try {
    const matches = await Match.find();

    res.status(200).json({
      success: true,
      count: matches.length,
      data: matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch matches",
      error: error.message,
    });
  }
};

// CREATE match (ADMIN)
exports.createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);

    res.status(201).json({
      success: true,
      message: "Match added successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add match",
      error: error.message,
    });
  }
};