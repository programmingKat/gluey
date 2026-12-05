const client = require("../config/openrouter")
const Meal = require("../models/Meal")
//const cloudinary = require("../middleware/cloudinary");


module.exports = {
    getMeals: async (req, res) => {
        let meals = await Meal.find({ parent: { $in: req.user._id } })
        res.render("meals.ejs", { user: req.user, meals });
    },
    newMeal: (req, res) => {
        res.render("newMeal.ejs");
    },
    searchFood: (req, res) => {
        //api call to manual food api
    },
    createMeal: (req, res) => {
        //console.log("ahh")
        console.log(req.body)
        const meal = new Meal({
            ...req.body,
            parent: req.user._id
        });
        meal.save((err) => {
            if (err) {
               console.log(err)
            }
    })
    res.redirect("/meals");

    },
    updateMeal: (req, res) => {
    },
    deleteMeal: () => {
    },
    getPlan: (req, res) => {
        res.render("plan.ejs")
    },
    savePlan: () => {
    },
}