const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");
const MoodLog = require("../models/MoodLog");

module.exports = {
    getMoodLog: (req, res) => {
        const childId = req.query.childId
        console.log(childId)
        res.render("moodLog.ejs", {user: req.user, childId: childId})
    },
    analyzeMood: (req, res) => {
    },
    createMoodLog: async (req, res) => {
        console.log(req.body)
        const mood = req.body.mood
        if(!mood){
            return res.status(400).json({success: false})
        }
        try{
            const moodLog = new MoodLog({
                moodName: mood,
                childId: req.query.childId, 
            })
            await moodLog.save()
            res.redirect(`/streak/${req.query.childId}?type=moodLog`)
        }catch(err){
            console.error(err)
        }
        
    },
    updateMoodLog: (req, res) => {
    },
    deleteMoodLog:()=>{
    }
}