const mongoose = require("mongoose");

const MoodLogSchema = new mongoose.Schema({
    moodName: { 
        type: String, 
        unique: false, 
        required: true
    },
    childId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Child",
        required: true
    },
    createdAt: { 
        type: Date, 
        default:Date.now,
        unique: false, 
        required: true,
    },
});

module.exports = mongoose.model("MoodLog", MoodLogSchema)