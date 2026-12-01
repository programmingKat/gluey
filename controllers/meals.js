const client = require("../config/openrouter")
//const cloudinary = require("../middleware/cloudinary");
const Meal = require("../models/Meal");

module.exports = {
    getMeals: (req, res) => {
        res.render("meals.ejs");
    },
    newMeal: (req, res) => {
        res.render("newMeal.ejs");
    },
    searchFood: (req, res) => {
        //api call to manual food api
    },
    createMeal: (req, res) => {
        // res.render("mealLog.ejs", { user: req.user, childId: req.query.id });
    },
    updateMeal: (req, res) => {
    },
    deleteMeal:()=> {
    },
    getPlan: ()=> {
    }, 
    savePlan:()=> {
    }, 
}