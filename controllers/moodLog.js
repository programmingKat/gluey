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
        const childId = req.query.childId
        const mood = req.body.mood
        if(!mood){
            return res.status(400).json({success: false})
        }
        try{
            const moodLog = new MoodLog({
                moodName: mood,
                childId: childId, 
            })
            await moodLog.save()
            res.redirect(`/streak/${childId}?type=moodLog`)
        }catch(err){
            console.error(err)
            res.redirect(`/streak/${childId}?type=moodLog&upload=failed`)
        }
        
    },
    updateMoodLog: (req, res) => {
    },
    deleteMoodLog:()=>{
    }
}