const mongoose = require("mongoose")

const MealLogSchema = new mongoose.Schema({
    mealName:{
        type: String,
        default: "not analyzed",
        required: false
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
        required: true, 
    },
    foodAnalysis:{
        type : String,
    }
})

module.exports = mongoose.model("MealLog", MealLogSchema)