const express = require("express");
const router = express.Router();
const Match = require("../models/Match");
const ical = require("ical-generator").default;

router.get("/fifa.ics", async (req, res) => {
  try {
    const matches = await Match.find({
      league: "FIFA",
    });

    const calendar = ical({
      name: "FIFA World Cup",
    });

    matches.forEach((match) => {
      const matchDate = new Date(match.matchDate);
      
      if (isNaN(matchDate.getTime())) {
        return;
      }

      const endDate = new Date(matchDate.getTime() + 2 * 60 * 60 * 1000);

      calendar.createEvent({
        start: matchDate,
        end: endDate,
        summary: `${match.homeTeam} vs ${match.awayTeam}`,
        location: match.venue || "TBD",
        description: `${match.homeTeam} vs ${match.awayTeam}`,
        timezone: "UTC"
      });
    });

    res.setHeader("Content-Type", "text/calendar; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Disposition", "inline");

    res.send(calendar.toString());
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;