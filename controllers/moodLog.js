const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");

module.exports = {
    getMoodLog: (req, res) => {
        res.render("moodLog.ejs")
    },
    analyzeMood: (req, res) => {
    },
    createMoodLog: (req, res) => {
    },
    updateMoodLog: (req, res) => {
    },
    deleteMoodLog:()=>{
    }
}