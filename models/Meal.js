const mongoose = require("mongoose")

const MealSchema = new mongoose.Schema({
    foodType:{
        type: String,
        required: false
    }, 
    foodName:{
        type: String,
        required: false
    }, 
    carbsPerPortion:{
        type: String,
        required: false
    }, 
    portionSize:{
        type: String,
        required: false
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", 
        required: true
    }
})
module.exports = mongoose.model("Meal", MealSchema)