const client = require("../config/openrouter")
const Meal = require("../models/Meal")
//const cloudinary = require("../middleware/cloudinary");


module.exports = {
    getMeals: async (req, res) => {
        let meals = await Meal.find({ 
            parent: { $in: req.user._id } 
        })
        console.log(meals)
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
            approved: true, 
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

    deleteMeal: async(req, res) => {
        try{
           console.log(req.body); 
           await Meal.deleteOne({_id: req.body.deletedMealId});
           return res.json(200, {success : true});
        } catch(err){
            //do something
            console.log(err)
        }
    },
    getPlan: (req, res) => {
        res.render("plan.ejs")
    },
    savePlan: () => {
    },
    approveMeal: async (req, res) =>{
        try{
           console.log(req.body); 
           await Meal.findOneAndUpdate({_id: req.body.approvalMealId}, 
            {
               $set: {approved: true}
            });
           return res.json(200, {success : true});
        } catch(err){
            //do something
            console.log(err)
        }
    }
}