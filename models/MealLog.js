const mongoose = require("mongoose")

const MealLogSchema = new mongoose.Schema({
    meal:{
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Meal", 
        required : true
    }, 
    image:{
        type: String, 
        required: true,
    }, 
    cloudinaryId:{
        type: String, 
        required: true,
    }, 
    createdAt: {
        type:Date, 
        default:Date.now,
        required:true,
    },
    childId:{
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Child",
        required: true, 
    },
})

module.exports = mongoose.model("MealLog", MealLogSchema)