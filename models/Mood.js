const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
    moodName: { 
        type: String, 
        unique: false, 
        required: true
    },
    createdAt: { 
        type: Date, 
        default:Date.now,
        unique: false, 
        required: true,
    },
});

module.exports = mongoose.model("Mood", MoodSchema)