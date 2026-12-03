const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");

module.exports = {
    getMealLog: (req, res) => {
        res.render("mealLog.ejs")
    },
    identifyMeal: (req, res) => {
    },
    createMealLog: (req, res) => {

    },
    updateMealLog: (req, res) => {
    },
    deleteMealLog:()=>{
    }
}