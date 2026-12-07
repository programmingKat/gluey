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
        const mood = req.body.mood
        if(!mood){
            return res.status(400).json({success: false})
        }
    },
    updateMoodLog: (req, res) => {
    },
    deleteMoodLog:()=>{
    }
}